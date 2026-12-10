export interface Skill {
  name: string;
  detail: {
    es: string;
    en: string;
  };
}

export interface SkillCategory {
  id: string;
  label: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  skills: Skill[];
}

export const skills: SkillCategory[] = [
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    description: {
      es: 'Interfaces rápidas, accesibles y cuidadas al detalle.',
      en: 'Fast, accessible interfaces with attention to detail.',
    },
    skills: [
      { name: 'React', detail: { es: 'UI componentizada', en: 'Component-driven UI' } },
      { name: 'TypeScript', detail: { es: 'Tipado estático', en: 'Static typing' } },
      { name: 'Astro', detail: { es: 'Sitios rápidos', en: 'Fast websites' } },
      { name: 'JavaScript', detail: { es: 'Lógica web', en: 'Web logic' } },
      { name: 'Tailwind CSS', detail: { es: 'Estilos utilitarios', en: 'Utility-first styling' } },
    ],
  },
  {
    id: 'backend',
    label: { es: 'Backend', en: 'Backend' },
    description: {
      es: 'APIs y lógica de negocio listas para producción.',
      en: 'Production-ready APIs and business logic.',
    },
    skills: [
      { name: '.NET Core', detail: { es: 'APIs robustas', en: 'Robust APIs' } },
      { name: 'C#', detail: { es: 'Lógica de negocio', en: 'Business logic' } },
      { name: 'Node.js', detail: { es: 'Servicios y tooling', en: 'Services & tooling' } },
      { name: 'REST APIs', detail: { es: 'Integración de sistemas', en: 'System integration' } },
    ],
  },
  {
    id: 'databases',
    label: { es: 'Bases de Datos', en: 'Databases' },
    description: {
      es: 'Modelado y consultas para datos confiables.',
      en: 'Modeling and queries for reliable data.',
    },
    skills: [
      { name: 'SQL Server', detail: { es: 'Entornos enterprise', en: 'Enterprise environments' } },
      {
        name: 'PostgreSQL',
        detail: { es: 'Relacional open source', en: 'Open-source relational' },
      },
    ],
  },
  {
    id: 'cloud',
    label: { es: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    description: {
      es: 'Deploy, versionado y flujo de trabajo continuo.',
      en: 'Deploy, versioning, and continuous workflow.',
    },
    skills: [
      { name: 'AWS', detail: { es: 'Servicios cloud', en: 'Cloud services' } },
      { name: 'Vercel', detail: { es: 'Deploy frontend', en: 'Frontend deploys' } },
      { name: 'Railway', detail: { es: 'Deploy de servicios', en: 'Service deploys' } },
      { name: 'GitHub', detail: { es: 'Control de versiones', en: 'Version control' } },
    ],
  },
  {
    id: 'ai',
    label: { es: 'Herramientas IA', en: 'AI Tools' },
    description: {
      es: 'Asistentes que potencian mi flujo de desarrollo.',
      en: 'Assistants that boost my development workflow.',
    },
    skills: [
      { name: 'Cursor', detail: { es: 'Editor con IA', en: 'AI-powered editor' } },
      { name: 'Claude AI', detail: { es: 'Asistencia técnica', en: 'Technical assistance' } },
    ],
  },
];
