export interface CvExperience {
  period: string;
  role: string;
  company: string;
  highlights: string[];
}

export interface CvProject {
  name: string;
  url?: string;
  stack: string;
  year: string;
  type: string;
  description: string;
}

export interface CvEducation {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

export interface CvContent {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  portfolioUrl: string;
  githubUrl?: string;
  linkedinUrl?: string;
  profile: string;
  experience: CvExperience[];
  projects: CvProject[];
  skills: {
    frontend: string[];
    backend: string[];
    databases: string[];
    cloud: string[];
    tools: string[];
  };
  education: CvEducation[];
  aptitudes: string[];
}

export interface CvPageLabels {
  professionalProfile: string;
  professionalExperience: string;
  technicalSkills: string;
  featuredProjects: string;
  education: string;
  aptitudes: string;
  contact: string;
  email: string;
  websitePortfolio: string;
  downloadPdf: string;
  skillCategories: Record<keyof CvContent['skills'], string>;
}

export const cvByLocale: Record<'es' | 'en', CvContent> = {
  es: {
    name: 'Matías Kalil Gómez',
    title: 'Desarrollador Web Full Stack',
    location: 'San Miguel, Buenos Aires, Argentina',
    phone: '+54 9 11 6137-5359',
    email: 'gomezukalil@gmail.com',
    portfolioUrl: 'https://ship-by-kalil.vercel.app/',
    githubUrl: 'https://github.com/Kalilgo',
    linkedinUrl: 'https://www.linkedin.com/in/matias-kalil-gomez/',
    profile: `Desarrollador Web Full Stack enfocado en aplicaciones para los sectores financiero e inmobiliario. Especializado en React, Astro, TypeScript, .NET Core y AWS. Experiencia en desarrollo de funcionalidades, migraciones de infraestructura y despliegue en producción. Orientado a soluciones escalables, rendimiento y trabajo en equipo bajo metodologías ágiles.`,
    experience: [
      {
        period: '2024 – Actualidad',
        role: 'Desarrollador Web Full Stack — Freelance',
        company: 'Equipo de desarrollo independiente',
        highlights: [
          'Desarrollo de interfaces modernas y responsivas con React, Astro y TypeScript',
          'Desarrollo de APIs y servicios backend con .NET Core y Node.js',
          'Gestión de bases de datos relacionales con SQL Server y PostgreSQL',
          'Lideré la migración de infraestructura de FinanzasArgy de Vercel/Railway a AWS (Amplify)',
          'Desarrollo e implementación de funcionalidades a medida para proyectos fintech e inmobiliarios',
          'Despliegue en producción con AWS, Vercel y Railway, con control de versiones en Git/GitHub',
        ],
      },
    ],
    projects: [
      {
        name: 'Cerquetech',
        url: 'https://cerquetech.com/',
        stack: 'SvelteKit, TypeScript, Three.js, Vite, EmailJS',
        year: '2025',
        type: 'Freelance',
        description:
          'Landing page de alto rendimiento para Cerquetech, con foco en identidad de marca y una experiencia visual diferenciada.',
      },
      {
        name: 'FinanzasArgy',
        url: 'https://finanzasargy.com/',
        stack: 'DaisyUI, Zustand, AWS Amplify',
        year: '',
        type: 'Freelance',
        description:
          'Plataforma financiera con cotizaciones del dólar, criptomonedas, bonos y noticias, con actualización automática cada 5 minutos.',
      },
      {
        name: 'PropI',
        stack: 'Vite, Prisma, PostgreSQL, AWS Lambda',
        year: '2024',
        type: 'Freelance',
        description:
          'Sistema inmobiliario con gestión de propiedades, clientes, alquileres y ventas, y panel de administración con métricas y reportes automáticos.',
      },
    ],
    skills: {
      frontend: [
        'React',
        'Astro',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'SvelteKit',
        'Vite',
        'DaisyUI',
      ],
      backend: ['.NET Core', 'C#', 'Node.js', 'REST APIs', 'MVC'],
      databases: ['SQL Server', 'PostgreSQL', 'Prisma'],
      cloud: ['AWS (Amplify, Lambda)', 'Vercel', 'Railway', 'Git', 'GitHub'],
      tools: ['Cursor', 'Claude AI', 'Copilot', 'Figma'],
    },
    education: [
      {
        degree: 'Licenciatura en Sistemas',
        institution: 'Universidad Nacional de General Sarmiento (UNGS)',
        period: '2019 – Actualidad',
        status: 'En curso',
      },
      {
        degree: 'Diplomatura en Programación .NET',
        institution: 'Universidad Tecnológica Nacional (UTN)',
        period: 'Mar. 2021 – Ago. 2021',
        status: 'Completado',
      },
      {
        degree: 'Bachiller en Humanidades y Ciencias Sociales',
        institution: 'Nuestra Señora Del Valle',
        period: '2011 – 2016',
        status: 'Completado',
      },
    ],
    aptitudes: [
      'Proactivo, perseverante y resolutivo',
      'Organizado y con atención al detalle',
      'Trabajo en equipo y comunicación efectiva',
      'Aprendizaje continuo',
      'Pensamiento analítico orientado a la resolución de problemas',
    ],
  },
  en: {
    name: 'Matías Kalil Gómez',
    title: 'Full Stack Web Developer',
    location: 'San Miguel, Buenos Aires, Argentina',
    phone: '+54 9 11 6137-5359',
    email: 'gomezukalil@gmail.com',
    portfolioUrl: 'https://ship-by-kalil.vercel.app/',
    githubUrl: 'https://github.com/Kalilgo',
    linkedinUrl: 'https://www.linkedin.com/in/matias-kalil-gomez/',
    profile: `Full Stack Web Developer focused on applications for the financial and real estate sectors. Specialized in React, Astro, TypeScript, .NET Core and AWS. Experienced in feature development, infrastructure migrations and production deployments. Focused on scalable solutions, performance and teamwork under agile methodologies.`,
    experience: [
      {
        period: '2024 – Present',
        role: 'Full Stack Web Developer — Freelance',
        company: 'Independent development team',
        highlights: [
          'Built modern, responsive interfaces with React, Astro and TypeScript',
          'Developed APIs and backend services with .NET Core and Node.js',
          'Managed relational databases with SQL Server and PostgreSQL',
          'Led the migration of FinanzasArgy infrastructure from Vercel/Railway to AWS (Amplify)',
          'Developed and implemented custom features for fintech and real estate projects',
          'Deployed to production on AWS, Vercel and Railway, with Git/GitHub version control',
        ],
      },
    ],
    projects: [
      {
        name: 'Cerquetech',
        url: 'https://cerquetech.com/',
        stack: 'SvelteKit, TypeScript, Three.js, Vite, EmailJS',
        year: '2025',
        type: 'Freelance',
        description:
          'High-performance landing page for Cerquetech, focused on brand identity and a distinctive visual experience.',
      },
      {
        name: 'FinanzasArgy',
        url: 'https://finanzasargy.com/',
        stack: 'DaisyUI, Zustand, AWS Amplify',
        year: '',
        type: 'Freelance',
        description:
          'Financial platform with dollar rates, cryptocurrencies, bonds and news, automatically updated every 5 minutes.',
      },
      {
        name: 'PropI',
        stack: 'Vite, Prisma, PostgreSQL, AWS Lambda',
        year: '2024',
        type: 'Freelance',
        description:
          'Real estate system for managing properties, clients, rentals and sales, with an admin dashboard featuring metrics and automated reports.',
      },
    ],
    skills: {
      frontend: [
        'React',
        'Astro',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'SvelteKit',
        'Vite',
        'DaisyUI',
      ],
      backend: ['.NET Core', 'C#', 'Node.js', 'REST APIs', 'MVC'],
      databases: ['SQL Server', 'PostgreSQL', 'Prisma'],
      cloud: ['AWS (Amplify, Lambda)', 'Vercel', 'Railway', 'Git', 'GitHub'],
      tools: ['Cursor', 'Claude AI', 'Copilot', 'Figma'],
    },
    education: [
      {
        degree: 'Bachelor’s in Information Systems',
        institution: 'Universidad Nacional de General Sarmiento (UNGS)',
        period: '2019 – Present',
        status: 'In progress',
      },
      {
        degree: '.NET Programming Diploma',
        institution: 'Universidad Tecnológica Nacional (UTN)',
        period: 'Mar. 2021 – Aug. 2021',
        status: 'Completed',
      },
      {
        degree: 'High School Diploma in Humanities and Social Sciences',
        institution: 'Nuestra Señora Del Valle',
        period: '2011 – 2016',
        status: 'Completed',
      },
    ],
    aptitudes: [
      'Proactive, persistent and resourceful',
      'Organized and detail-oriented',
      'Teamwork and effective communication',
      'Continuous learning',
      'Analytical thinking focused on problem solving',
    ],
  },
};

export const cvPageLabels: Record<'es' | 'en', CvPageLabels> = {
  es: {
    professionalProfile: 'Perfil Profesional',
    professionalExperience: 'Experiencia Profesional',
    technicalSkills: 'Habilidades Técnicas',
    featuredProjects: 'Proyectos Destacados',
    education: 'Educación',
    aptitudes: 'Aptitudes',
    contact: 'Contacto',
    email: 'Email',
    websitePortfolio: 'Sitio web / Portfolio',
    downloadPdf: 'Descargar',
    skillCategories: {
      frontend: 'Frontend',
      backend: 'Backend',
      databases: 'Bases de datos',
      cloud: 'Cloud y DevOps',
      tools: 'Herramientas',
    },
  },
  en: {
    professionalProfile: 'Professional profile',
    professionalExperience: 'Work experience',
    technicalSkills: 'Technical skills',
    featuredProjects: 'Featured projects',
    education: 'Education',
    aptitudes: 'Strengths',
    contact: 'Contact',
    email: 'Email',
    websitePortfolio: 'Website / portfolio',
    downloadPdf: 'Download',
    skillCategories: {
      frontend: 'Frontend',
      backend: 'Backend',
      databases: 'Databases',
      cloud: 'Cloud & DevOps',
      tools: 'Tools',
    },
  },
};
