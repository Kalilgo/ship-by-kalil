import { useReducedMotion } from 'framer-motion';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';
import { staggerDelay } from '../lib/motion';
import esI18n from '../i18n/es.json';
import enI18n from '../i18n/en.json';
import { TechTagIcon } from './ui/TechTagIcon';

interface SkillsProps {
  locale?: 'es' | 'en';
}

const categoryStyle: Record<
  string,
  { icon: string; ring: string; chip: string; glow: string }
> = {
  frontend: {
    icon: '⚡',
    ring: 'border-accent-cyan/30 hover:border-accent-cyan/60',
    chip: 'border-accent-cyan/20 bg-accent-cyan/10 text-accent-cyan',
    glow: 'from-accent-cyan/12',
  },
  backend: {
    icon: '🔧',
    ring: 'border-accent/30 hover:border-accent/60',
    chip: 'border-accent/20 bg-accent/10 text-accent',
    glow: 'from-accent/12',
  },
  databases: {
    icon: '🗄️',
    ring: 'border-purple-500/30 hover:border-purple-500/60',
    chip: 'border-purple-500/20 bg-purple-500/10 text-purple-400',
    glow: 'from-purple-500/12',
  },
  cloud: {
    icon: '☁️',
    ring: 'border-emerald-500/30 hover:border-emerald-500/60',
    chip: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
    glow: 'from-emerald-500/12',
  },
  ai: {
    icon: '🤖',
    ring: 'border-amber-500/30 hover:border-amber-500/60',
    chip: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
    glow: 'from-amber-500/12',
  },
};

export default function Skills({ locale = 'es' }: SkillsProps) {
  const prefersReducedMotion = useReducedMotion();
  const t = locale === 'en' ? enI18n : esI18n;

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-text-primary mb-3">
            {t.skillsSection.title}
            <span className="text-accent-cyan">{t.skillsSection.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary text-sm md:text-base">
            {t.skillsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {skills.map((category, categoryIndex) => {
            const style = categoryStyle[category.id] ?? categoryStyle.frontend;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 6 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.18 }
                    : {
                        duration: 0.4,
                        delay: staggerDelay(categoryIndex, 0.06, prefersReducedMotion),
                        type: 'spring',
                        stiffness: 130,
                        damping: 20,
                      }
                }
                className={`group relative overflow-hidden rounded-2xl border bg-surface-2/40 p-5 sm:p-6 transition-colors duration-300 ${style.ring} ${
                  categoryIndex === 0 ? 'md:col-span-2 xl:col-span-2' : ''
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${style.glow} via-transparent to-transparent`}
                  aria-hidden="true"
                />

                <header className="relative flex items-start gap-3 mb-4">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-background/70 text-xl"
                    aria-hidden="true"
                  >
                    {style.icon}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold font-heading text-text-primary leading-tight">
                      {category.label[locale]}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {category.description[locale]}
                    </p>
                  </div>
                </header>

                <ul className="relative flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <span
                        title={skill.detail[locale]}
                        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-sm font-medium transition-colors ${style.chip}`}
                      >
                        <TechTagIcon tag={skill.name} />
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-text-muted">
          {t.skillsSection.note}
        </p>
      </div>
    </section>
  );
}
