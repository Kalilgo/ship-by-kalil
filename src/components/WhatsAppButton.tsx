'use client';

import { createPortal } from 'react-dom';
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react';
import type { FloatingWhatsAppProps } from 'react-floating-whatsapp';

import { getLocaleFromUrl } from '../i18n';
import type { Locale } from '../i18n';
import { WHATSAPP_DIGITS } from '../data/social';
import { attachPortfolioWhatsAppOpener } from '../lib/openFloatingWhatsApp';

import './WhatsAppButton.css';

/*
 * react-floating-whatsapp inyecta su CSS como un <style> en <head> en runtime
 * (no forma parte del HTML del servidor). El ClientRouter de Astro reemplaza el
 * <head> en cada navegación y elimina ese <style> porque no existe en el nuevo
 * documento → el widget pierde posición/estilos ("se abre en cualquier lado").
 * Guardamos la referencia para re-insertarla después de cada swap.
 */
const WA_STYLE_MARKER = 'floatingWhatsapp';
let waStyleEl: HTMLStyleElement | null = null;

function findWaStyle(): HTMLStyleElement | null {
  if (typeof document === 'undefined') return null;
  for (const el of Array.from(document.head.querySelectorAll('style'))) {
    if (el.textContent?.includes(WA_STYLE_MARKER)) return el;
  }
  return null;
}

function captureWaStyle(): void {
  waStyleEl = findWaStyle();
}

function restoreWaStyle(): void {
  if (typeof document === 'undefined') return;
  if (findWaStyle()) return;
  const el = waStyleEl ?? findWaStyle();
  if (el) document.head.appendChild(el);
}

const translations = {
  es: {
    message:
      '¡Hola! Soy Matías, desarrollador web. Si estás buscando sumar alguien a tu equipo o tenés un proyecto, escribime y lo charlamos 🚀',
    status: 'Normalmente respondo en menos de 24 horas',
    placeholder: 'Escribe tu mensaje...',
  },
  en: {
    message:
      "Hi! I'm Matías, web developer. If you're looking to add someone to your team or have a project, let's chat 🚀",
    status: 'I usually respond within 24 hours',
    placeholder: 'Write your message...',
  },
};

export default function WhatsAppButton() {
  const [locale, setLocale] = useState<Locale>(() =>
    typeof window !== 'undefined' ? getLocaleFromUrl(window.location.pathname) : 'es'
  );
  const [portalEl, setPortalEl] = useState<HTMLElement | null>(null);
  const portalElRef = useRef<HTMLElement | null>(null);
  const [FloatingWidget, setFloatingWidget] = useState<ComponentType<FloatingWhatsAppProps> | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    import('react-floating-whatsapp').then((mod) => {
      if (cancelled) return;
      captureWaStyle();
      setFloatingWidget(() => mod.FloatingWhatsApp);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useLayoutEffect(() => {
    const el = document.createElement('div');
    el.setAttribute('data-portfolio-whatsapp-root', '');
    document.body.appendChild(el);
    portalElRef.current = el;
    setPortalEl(el);
    return () => {
      el.remove();
      portalElRef.current = null;
    };
  }, []);

  useEffect(() => {
    setLocale(getLocaleFromUrl(window.location.pathname));
  }, []);

  /* ClientRouter reemplaza <body>/<head>: re-montamos portal + CSS tras cada swap. */
  useEffect(() => {
    if (!portalEl) return;

    const sync = () => {
      restoreWaStyle();
      const el = portalElRef.current;
      if (el && !document.body.contains(el)) document.body.appendChild(el);
    };

    const onPageLoad = () => {
      sync();
      setLocale(getLocaleFromUrl(window.location.pathname));
    };

    sync();
    document.addEventListener('astro:after-swap', sync);
    document.addEventListener('astro:page-load', onPageLoad);
    return () => {
      document.removeEventListener('astro:after-swap', sync);
      document.removeEventListener('astro:page-load', onPageLoad);
    };
  }, [portalEl]);

  useEffect(() => {
    return attachPortfolioWhatsAppOpener(() => {
      window.setTimeout(() => {
        const root = document.querySelector('.floating-whatsapp');
        const launcher =
          root?.querySelector<HTMLElement>(':scope > div.floating-whatsapp-button') ??
          document.querySelector<HTMLElement>('div.floating-whatsapp-button');
        launcher?.click();
      }, 0);
    });
  }, []);

  const t = translations[locale];

  if (!portalEl || !FloatingWidget) return null;

  const widget = (
    <FloatingWidget
      phoneNumber={`+${WHATSAPP_DIGITS}`}
      accountName="Matías Kalil Gómez"
      chatMessage={t.message}
      statusMessage={t.status}
      placeholder={t.placeholder}
      messageDelay={1}
      chatboxHeight={380}
      allowEsc
      allowClickAway
      style={{ zIndex: 10020 }}
      avatar="/images/matias-kalil-portrait.png"
    />
  );

  return createPortal(widget, portalEl);
}
