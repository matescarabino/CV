export interface Link {
  url: string;
  text: string;
}

export interface Job {
  time: string;
  title: string;
  url?: string;
  role?: string;
  description?: string;
  technologies?: string[];
  projects?: { name: string; description: string }[];
  link?: Link;
}

/** Fila de dos columnas: etiqueta a la izquierda, contenido a la derecha. */
export interface Row {
  label: string;
  text?: string;
  link?: Link;
}

export interface CVData {
  lang: string;
  pdf: { fileName: string; label: string };
  name: string;
  degree: string;
  role: string;
  image: { src: string; alt: string };
  contact: { label: string; value: string; url?: string }[];
  /** `lead` se muestra en negrita al principio del perfil. */
  profile: { lead: string; text: string };
  experience: { title: string; items: Job[] };
  personalProjects: { title: string; items: Job[] };
  skills: { title: string; items: Row[] };
  education: { title: string; items: Job[] };
  earlierExperience: { title: string; items: Job[] };
  languages: { title: string; text: string };
  links: { title: string; items: Row[] };
}

const image = "/assets/images/profile.webp";
const finalProjectUrl = "PDFs/ProyectoFinal_ScarabinoMateo.pdf";
const bootcampCertificateUrl = "PDFs/Certificado_RR.pdf";
const hittTechnologies = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Claude Code"];
const radiumTechnologies = ["TypeScript", "Node.js", "React", "Next.js", "PostgreSQL", "SQL Server", "MongoDB"];
const laJuntadaTechnologies = ["React", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase", "Firebase"];
const profileLinks: Row[] = [
  {
    label: "LinkedIn",
    link: { url: "https://www.linkedin.com/in/mateoscarabino", text: "linkedin.com/in/mateoscarabino" },
  },
  { label: "GitHub", link: { url: "https://github.com/matescarabino", text: "github.com/matescarabino" } },
];

export const cvDataEs: CVData = {
  lang: "es",
  pdf: { fileName: "CV-Scarabino.pdf", label: "Descargar CV en PDF" },
  name: "Mateo Scarabino",
  degree: "Ingeniero en Sistemas Informáticos",
  role: "Desarrollador Web Full Stack",
  image: { src: image, alt: "Foto de Mateo Scarabino" },
  contact: [
    { label: "Nacimiento", value: "24/03/1998" },
    { label: "Ubicación", value: "Rosario, Argentina" },
    { label: "Teléfono", value: "+54 341 325 4929", url: "tel:+543413254929" },
    { label: "Email", value: "matescarabino@gmail.com", url: "mailto:matescarabino@gmail.com" },
  ],
  profile: {
    lead: "Ingeniero en Sistemas Informáticos",
    text: "con más de 4 años de experiencia como desarrollador web full stack. Llevo proyectos de punta a punta e integro IA en los productos y en mi forma de trabajar.",
  },
  experience: {
    title: "Experiencia",
    items: [
      {
        time: "04/2026 – Actualidad",
        title: "Rosental Inversiones – HITT Process",
        url: "https://hittprocess.com",
        role: "Tech Lead y Desarrollador Full Stack",
        description:
          "Referente técnico de una plataforma que releva los procesos de una empresa con entrevistas conducidas por IA y propone planes de acción.",
        technologies: hittTechnologies,
      },
      {
        time: "02/2023 – 02/2026",
        title: "Radium Rocket – Software Factory",
        url: "https://radiumrocket.com/",
        role: "Desarrollador Web Full Stack",
        description: "Más de 10 proyectos internos y para clientes, en frontend, backend y bases de datos.",
        technologies: radiumTechnologies,
        projects: [
          { name: "Qira Pagos", description: "Billetera virtual y trading de granos" },
          { name: "Qira Global", description: "Tienda virtual de agroinsumos" },
          { name: "Aapresid", description: "Portal de noticias con backoffice" },
          { name: "Newsreadeck", description: "Backend de una app iOS de noticias" },
          { name: "Hedgit", description: "Asesoría de mercados agrícolas" },
          { name: "Norpan", description: "Ecommerce mayorista" },
          { name: "Realidad virtual", description: "Space Prison, La Económica y Fundemap" },
          { name: "Gestión interna", description: "Radium Admin y Radium Accountancy" },
        ],
      },
    ],
  },
  personalProjects: {
    title: "Proyecto personal",
    items: [
      {
        time: "2025 – Actualidad",
        title: "LaJuntada",
        url: "https://lajuntada.com",
        role: "Producto propio, desarrollado con IA",
        description:
          "App para que grupos de amigos registren sus juntadas, con asistencias, fotos y rankings. En revisión para Play Store.",
        technologies: laJuntadaTechnologies,
      },
    ],
  },
  skills: {
    title: "Habilidades",
    items: [
      { label: "Frontend", text: "TypeScript, JavaScript, React, Next.js, Tailwind CSS, HTML, CSS" },
      {
        label: "Backend y datos",
        text: "Node.js, API REST, Prisma, PostgreSQL, SQL Server, MongoDB, Supabase, Firebase",
      },
      { label: "Testing y DevOps", text: "Vitest, Playwright, Git, GitHub Actions, CI/CD, Vercel, Linux, Jira" },
      {
        label: "IA",
        text: "Claude, Claude Code, OpenAI, Gemini, LLMs, MCP, agentes de IA, prompt engineering, Vercel AI SDK",
      },
    ],
  },
  education: {
    title: "Formación y cursos",
    items: [
      {
        time: "2023",
        title: "Ingeniería en Sistemas Informáticos",
        role: "Universidad Abierta Interamericana (UAI), Rosario",
        description:
          "Proyecto final: WorkLink, una plataforma web para encontrar y contratar profesionales de servicios, desde el plan de negocio hasta un prototipo funcional.",
        link: { url: finalProjectUrl, text: "Ver proyecto final" },
      },
      {
        time: "2022",
        title: "React Js y JavaScript",
        role: "CoderHouse",
      },
      {
        time: "2021",
        title: "Diplomatura en Programación Web Full Stack",
        role: "Universidad Tecnológica Nacional (UTN)",
      },
      {
        time: "2015",
        title: "Bachiller en Ciencias Naturales",
        role: "Colegio Stella Maris de Fisherton, Rosario",
      },
    ],
  },
  earlierExperience: {
    title: "Experiencia anterior",
    items: [
      {
        time: "08/2022 – 12/2022",
        title: "Radium Rocket – Bootcamp",
        description: "Simulación de trabajo real, con reuniones diarias, clases y desarrollo semanal en equipo.",
        link: { url: bootcampCertificateUrl, text: "Ver certificado" },
      },
      {
        time: "2018 – 2022",
        title: "Minería de criptomonedas con GPUs",
        description:
          "Armado y gestión de equipos en Linux, con monitoreo, mantenimiento y cobro automático a clientes.",
      },
      {
        time: "2017 – 2021",
        title: "Servicio técnico de PC",
        description: "Reparación, instalación de sistemas y mantenimiento.",
      },
    ],
  },
  languages: {
    title: "Idiomas",
    text: "Inglés: lectura, escucha y escritura, nivel alto. Conversación, nivel medio.",
  },
  links: { title: "Enlaces", items: profileLinks },
};

export const cvDataEn: CVData = {
  lang: "en",
  pdf: { fileName: "CV-Scarabino-EN.pdf", label: "Download CV as PDF" },
  name: "Mateo Scarabino",
  degree: "Information Systems Engineer",
  role: "Full Stack Web Developer",
  image: { src: image, alt: "Photo of Mateo Scarabino" },
  contact: [
    { label: "Date of birth", value: "24/03/1998" },
    { label: "Location", value: "Rosario, Argentina" },
    { label: "Phone", value: "+54 341 325 4929", url: "tel:+543413254929" },
    { label: "Email", value: "matescarabino@gmail.com", url: "mailto:matescarabino@gmail.com" },
  ],
  profile: {
    lead: "Information Systems Engineer",
    text: "with over 4 years of experience as a full stack web developer. I take projects end to end and integrate AI into the products and into the way I work.",
  },
  experience: {
    title: "Experience",
    items: [
      {
        time: "04/2026 – Present",
        title: "Rosental Inversiones – HITT Process",
        url: "https://hittprocess.com",
        role: "Tech Lead and Full Stack Developer",
        description:
          "Technical point of reference for a platform that maps a company's processes through interviews led by AI and proposes action plans.",
        technologies: hittTechnologies,
      },
      {
        time: "02/2023 – 02/2026",
        title: "Radium Rocket – Software Factory",
        url: "https://radiumrocket.com/",
        role: "Full Stack Web Developer",
        description: "Over 10 internal and client projects, across frontend, backend and databases.",
        technologies: radiumTechnologies,
        projects: [
          { name: "Qira Pagos", description: "Virtual wallet and grain trading" },
          { name: "Qira Global", description: "Online store for farm supplies" },
          { name: "Aapresid", description: "News portal with backoffice" },
          { name: "Newsreadeck", description: "Backend for an iOS news app" },
          { name: "Hedgit", description: "Agricultural market advisory" },
          { name: "Norpan", description: "Wholesale ecommerce" },
          { name: "Virtual reality", description: "Space Prison, La Económica and Fundemap" },
          { name: "Internal management", description: "Radium Admin and Radium Accountancy" },
        ],
      },
    ],
  },
  personalProjects: {
    title: "Personal project",
    items: [
      {
        time: "2025 – Present",
        title: "LaJuntada",
        url: "https://lajuntada.com",
        role: "My own product, built with AI",
        description:
          "App for groups of friends to log their get-togethers, with attendance, photos and rankings. Under review for the Play Store.",
        technologies: laJuntadaTechnologies,
      },
    ],
  },
  skills: {
    title: "Skills",
    items: [
      { label: "Frontend", text: "TypeScript, JavaScript, React, Next.js, Tailwind CSS, HTML, CSS" },
      {
        label: "Backend and data",
        text: "Node.js, REST APIs, Prisma, PostgreSQL, SQL Server, MongoDB, Supabase, Firebase",
      },
      { label: "Testing, DevOps", text: "Vitest, Playwright, Git, GitHub Actions, CI/CD, Vercel, Linux, Jira" },
      {
        label: "AI",
        text: "Claude, Claude Code, OpenAI, Gemini, LLMs, MCP, AI agents, prompt engineering, Vercel AI SDK",
      },
    ],
  },
  education: {
    title: "Education and courses",
    items: [
      {
        time: "2023",
        title: "Information Systems Engineering",
        role: "Universidad Abierta Interamericana (UAI), Rosario",
        description:
          "Final project: WorkLink, a web platform to find and hire service professionals, from the business plan to a working prototype.",
        link: { url: finalProjectUrl, text: "View final project" },
      },
      {
        time: "2022",
        title: "React Js and JavaScript",
        role: "CoderHouse",
      },
      {
        time: "2021",
        title: "Diploma in Full Stack Web Programming",
        role: "Universidad Tecnológica Nacional (UTN)",
      },
    ],
  },
  earlierExperience: {
    title: "Earlier experience",
    items: [
      {
        time: "08/2022 – 12/2022",
        title: "Radium Rocket – Bootcamp",
        description: "Real job simulation, with daily meetings, classes and weekly team development.",
        link: { url: bootcampCertificateUrl, text: "View certificate" },
      },
      {
        time: "2018 – 2022",
        title: "Cryptocurrency mining with GPUs",
        description: "Built and managed Linux rigs, with monitoring, maintenance and automatic client payments.",
      },
      {
        time: "2017 – 2021",
        title: "PC technical service",
        description: "Repairs, system installation and maintenance.",
      },
    ],
  },
  languages: {
    title: "Languages",
    text: "English: advanced reading, listening and writing. Intermediate speaking.",
  },
  links: { title: "Links", items: profileLinks },
};
