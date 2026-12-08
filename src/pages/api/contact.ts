import type { APIRoute } from 'astro';

import { siteFixture } from '../../fixtures/site.fixture';

export const prerender = false;

const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 3;
const rateLimitStore = new Map<string, { count: number; timestamp: number }>();

function evictStaleEntries(now: number): void {
  for (const [key, val] of rateLimitStore) {
    if (now - val.timestamp > RATE_LIMIT_WINDOW) {
      rateLimitStore.delete(key);
    }
  }
}

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

function checkRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  evictStaleEntries(now);
  const record = rateLimitStore.get(ip);

  if (!record || now - record.timestamp > RATE_LIMIT_WINDOW) {
    rateLimitStore.set(ip, { count: 1, timestamp: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1, resetAt: now + RATE_LIMIT_WINDOW };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0, resetAt: record.timestamp + RATE_LIMIT_WINDOW };
  }

  record.count++;
  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX - record.count,
    resetAt: record.timestamp + RATE_LIMIT_WINDOW,
  };
}

function jsonResponse(
  body: object,
  status: number,
  headers: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  });
}

function rateLimitHeaders(rateLimit: RateLimitResult): Record<string, string> {
  return {
    'X-RateLimit-Limit': String(RATE_LIMIT_MAX),
    'X-RateLimit-Remaining': String(rateLimit.remaining),
    'X-RateLimit-Reset': String(Math.ceil(rateLimit.resetAt / 1000)),
  };
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip')?.trim() ||
      'unknown';

    const rateLimit = checkRateLimit(clientIp);
    if (!rateLimit.allowed) {
      return jsonResponse({ error: 'Too many requests. Please try again later.' }, 429, {
        ...rateLimitHeaders(rateLimit),
        'Retry-After': String(Math.max(1, Math.ceil((rateLimit.resetAt - Date.now()) / 1000))),
      });
    }

    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return jsonResponse({ error: 'All fields are required' }, 400, rateLimitHeaders(rateLimit));
    }

    if (!validateEmail(String(email))) {
      return jsonResponse({ error: 'Invalid email format' }, 400, rateLimitHeaders(rateLimit));
    }

    const { maxLengths } = siteFixture.contact;
    if (
      String(name).length > maxLengths.name ||
      String(email).length > maxLengths.email ||
      String(subject).length > maxLengths.subject ||
      String(message).length > maxLengths.message
    ) {
      return jsonResponse({ error: 'Payload too large' }, 400, rateLimitHeaders(rateLimit));
    }

    const escapeHtml = (s: string): string =>
      s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const safeName = escapeHtml(String(name));
    const safeEmail = escapeHtml(String(email));
    const safeSubject = escapeHtml(String(subject));
    const safeMessage = escapeHtml(String(message));

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || 'gomezukalil@gmail.com';

    if (!resendApiKey) {
      console.error('RESEND_API_KEY not configured');
      return jsonResponse(
        { error: 'Email service not configured' },
        500,
        rateLimitHeaders(rateLimit)
      );
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: contactEmail,
        subject: `Portfolio: ${subject}`,
        html: `
          <h2>Nuevo mensaje desde el portfolio</h2>
          <p><strong>Nombre:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Asunto:</strong> ${safeSubject}</p>
          <p><strong>Mensaje:</strong></p>
          <p>${safeMessage.replace(/\n/g, '<br/>')}</p>
        `,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Resend API error:', errorData);
      throw new Error('Failed to send email');
    }

    return jsonResponse({ success: true }, 200, rateLimitHeaders(rateLimit));
  } catch (error) {
    console.error('Contact API error:', error);
    return jsonResponse({ error: 'Failed to send message' }, 500);
  }
};
