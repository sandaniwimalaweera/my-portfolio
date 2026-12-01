// ─────────────────────────────────────────────────────────────
//  All personal content lives here. Edit this file to update
//  the portfolio. Content below is taken from Sandani's CV.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sandani Wimalaweera',
  firstName: 'Sandani', // shown big in the hero ("Hi, I'm ___") and as the logo
  initials: 'SW', // shown when there's no photo
  headline: 'Full Stack Developer',
  intro: 'Full stack developer with a year of industry experience building and maintaining web applications in Agile teams, from Angular and Spring Boot platforms to offline-first React and Next.js apps.',
  about: [
    'I’m a **full stack developer** with one year of industry experience developing and maintaining web applications in Agile environments. I work across **JavaScript, TypeScript, React, Next.js, Node.js, Angular and Spring Boot**, with hands-on experience in **RESTful API development**, database management and building scalable web solutions.',
    'I’m a quick learner with strong problem-solving, communication and teamwork skills, and I’m passionate about continuous learning and building **innovative software solutions**, including practical AI tools.',
  ],
  photo: '/me.png',
  resume: '', // e.g. '/resume.pdf'. Leave empty and the "Download CV" button is hidden.
};

export const contact = {
  email: 'sandaniwimalaweera1@gmail.com',
  phone: '071-429 4832', // Leave empty ('') to hide your number from the site.
  location: 'Colombo, Sri Lanka',
};

// Round icon buttons under the hero and in the footer. icon: linkedin | github | leetcode | globe | mail
export const socials = [
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/sandani-wimalaweera-bb8285247/' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/sandaniwimalaweera' },
  { label: 'Email', icon: 'mail', href: `mailto:${contact.email}` },
];

// The info grid next to "Get to know me". icon: user | mail | pin | phone | cap | chart | code | star
export const facts = [
  { icon: 'user', label: 'Name', value: profile.name },
  { icon: 'mail', label: 'Email', value: contact.email, wide: true },
  { icon: 'pin', label: 'Location', value: contact.location },
  ...(contact.phone ? [{ icon: 'phone', label: 'Phone', value: contact.phone }] : []),
  { icon: 'cap', label: 'Education', value: 'BSc (Hons) in IT', sub: 'University of Kelaniya · 2023 – 2026' },
  { icon: 'code', label: 'Experience', value: 'Full Stack Developer Intern', sub: 'X-venture Global Solutions · 1 year' },
];

export const seo = {
  siteUrl: 'https://sandani.builtx.dev', // keep in sync with astro.config.mjs
  // ~50-60 characters: what shows as the blue link in Google
  title: `${profile.name} | Full Stack Developer in Sri Lanka`,
  // ~150-160 characters: the grey text under the link in Google
  description: `${profile.name}, full stack developer in Colombo, Sri Lanka. Web apps with Angular, Spring Boot, React, Next.js and Node.js. Projects, skills and experience.`,
  image: '/og.png', // 1200x630 share image for LinkedIn, WhatsApp, X…
  imageAlt: `${profile.name}, Full Stack Developer`,
  keywords: [
    profile.name, 'Sandani', 'Wimalaweera', 'full stack developer', 'web developer', 'software engineer',
    'associate software engineer', 'Sri Lanka', 'Colombo', 'Angular', 'Spring Boot', 'React', 'Next.js',
    'Node.js', 'TypeScript', 'portfolio', 'University of Kelaniya',
  ],
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const experience = [
  {
    role: 'Full Stack Developer Intern',
    company: 'X-venture Global Solutions PVT Ltd.',
    location: 'Colombo, Sri Lanka',
    period: 'July 2025 – July 2026',
    points: [
      'Developed and maintained features of an API design and management platform using Angular and Spring Boot.',
      'Built and integrated RESTful APIs connecting the frontend and backend services.',
      'Implemented new features, fixed bugs and improved application performance.',
      'Worked with cross-functional teams in an Agile environment, using Git for version control.',
      'Containerized services with Docker to keep development and deployment environments consistent.',
    ],
    tech: ['Angular', 'Spring Boot', 'REST APIs', 'Postman', 'Git', 'Docker', 'Jira', 'Agile', 'Next.js'],
  },
];

// `logo` is a simple-icons export name (see https://simpleicons.org), or a built-in icon name from lib/icons.ts.
export const skills = [
  { group: 'Programming', items: [
    { name: 'Java', logo: 'siOpenjdk' },
    { name: 'C#', logo: 'siDotnet' },
    { name: 'JavaScript', logo: 'siJavascript' },
    { name: 'TypeScript', logo: 'siTypescript' },
    { name: 'PHP', logo: 'siPhp' },
    { name: 'Python', logo: 'siPython' },
  ] },
  { group: 'Frontend', items: [
    { name: 'Angular', logo: 'siAngular' },
    { name: 'React', logo: 'siReact' },
    { name: 'Next.js', logo: 'siNextdotjs' },
    { name: 'HTML5', logo: 'siHtml5' },
    { name: 'CSS3', logo: 'siCss' },
    { name: 'Tailwind CSS', logo: 'siTailwindcss' },
  ] },
  { group: 'Backend & API', items: [
    { name: 'Spring Boot', logo: 'siSpringboot' },
    { name: 'Node.js', logo: 'siNodedotjs' },
    { name: 'Express.js', logo: 'siExpress' },
    { name: 'FastAPI', logo: 'siFastapi' },
    { name: 'RESTful APIs', logo: 'link' },
    { name: 'JSON', logo: 'siJson' },
  ] },
  { group: 'Mobile', items: [
    { name: 'Flutter', logo: 'siFlutter' },
    { name: 'React Native', logo: 'siReact' },
  ] },
  { group: 'Databases', items: [
    { name: 'PostgreSQL', logo: 'siPostgresql' },
    { name: 'MySQL', logo: 'siMysql' },
    { name: 'MongoDB', logo: 'siMongodb' },
    { name: 'Firebase', logo: 'siFirebase' },
    { name: 'Prisma', logo: 'siPrisma' },
  ] },
  { group: 'AI & Data', items: [
    { name: 'OpenAI API', logo: 'spark' },
    { name: 'Anthropic API', logo: 'siAnthropic' },
    { name: 'Pandas', logo: 'siPandas' },
    { name: 'NumPy', logo: 'siNumpy' },
    { name: 'TensorFlow', logo: 'siTensorflow' },
    { name: 'PyTorch', logo: 'siPytorch' },
  ] },
  { group: 'Tools & Platform', items: [
    { name: 'Git', logo: 'siGit' },
    { name: 'Docker', logo: 'siDocker' },
    { name: 'CI/CD', logo: 'loop' },
    { name: 'Jira', logo: 'siJira' },
    { name: 'Postman', logo: 'siPostman' },
    { name: 'AWS', logo: 'cloud' },
  ] },
];

export const softSkills = ['Effective communication', 'Teamwork & collaboration', 'Adaptability & willingness to learn', 'Time management & organization'];

// Rotating lines typed in the hero tile.
export const typingLines = [
  'building an offline-first POS with Next.js',
  'wiring OpenAI into a FastAPI support agent',
  'shipping Angular + Spring Boot features',
  'learning MLOps for generative AI',
];

// "How I work" steps. icon from lib/icons.ts
export const workflow = [
  { title: 'Understand', body: 'Talk to the people who will use it and pin down the real problem.', icon: 'ear' },
  { title: 'Design', body: 'Sketch flows and screens, agree on the data and the APIs.', icon: 'pen' },
  { title: 'Build', body: 'Ship small, typed, tested pieces in short Agile iterations.', icon: 'code' },
  { title: 'Ship & improve', body: 'Containerize, deploy, watch how it is used and keep improving.', icon: 'rocket' },
];

// image: a screenshot in /public, or '' to show an icon panel instead (icon from lib/icons.ts).
export const projects = [
  {
    name: 'WhatsApp-First POS & Billing PWA',
    tag: 'SaaS · 2026',
    summary: 'An offline-first, installable POS and billing SaaS for small businesses: billing, inventory, WhatsApp digital receipts and sales reporting, with no hardware required.',
    bullets: [
      'Offline-first: sales save on the device and sync when back online',
      'Digital receipts sent to customers on WhatsApp',
      'Inventory tracking and sales reporting',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'Prisma', 'MySQL', 'RxDB', 'Tailwind CSS'],
    image: '/projects/bila/1.webp',
    gallery: ['/projects/bila/1.webp', '/projects/bila/2.webp', '/projects/bila/3.webp', '/projects/bila/4.webp', '/projects/bila/5.webp'],
    icon: 'chart',
    demo: 'https://bila.builtx.dev',
    code: '',
  },
  {
    name: 'CURVES Online Clothing Store',
    tag: 'E-commerce · Full stack',
    summary: 'A complete online clothing store with 360° and 3D product views, cash-on-delivery checkout and a full admin dashboard.',
    bullets: [
      '360° photo spins and interactive 3D models with AR on supported phones',
      'Cash-on-delivery and bank-transfer checkout, promo codes and order tracking',
      'Admin dashboard for sales, stock, products, orders, invoices and customers',
    ],
    stack: ['Node.js', 'Express', 'SQLite', '3D / AR viewer'],
    image: '/projects/curves/1.webp',
    gallery: ['/projects/curves/1.webp', '/projects/curves/2.webp', '/projects/curves/3.webp', '/projects/curves/4.webp', '/projects/curves/5.webp'],
    icon: 'tag',
    demo: '/projects/curves/demo.mp4', // walkthrough video (the store isn't deployed)
    code: '',
  },
  {
    name: 'Customer Support AI Agent',
    tag: 'AI · 2026',
    summary: 'An AI-powered customer support chat agent with a Python/FastAPI backend that uses OpenAI to generate replies, and a React chat widget on the front end.',
    bullets: [
      'FastAPI backend integrating the OpenAI API',
      'Embeddable React JS chat widget',
      'Pydantic request validation and python-dotenv for API keys',
    ],
    stack: ['Python', 'FastAPI', 'Uvicorn', 'Pydantic', 'OpenAI', 'React'],
    image: '',
    icon: 'chat',
    demo: '',
    code: '',
  },
  {
    name: 'Cloth Thrifting Platform',
    tag: 'Marketplace · 2025',
    summary: 'A marketplace where sellers list second-hand clothes and buyers browse, purchase and donate items.',
    bullets: [
      'User authentication',
      'Separate seller and buyer dashboards',
      'Listings, purchases and donations',
    ],
    stack: ['React', 'Node.js', 'Next.js'],
    image: '',
    icon: 'tag',
    demo: '',
    code: '',
  },
  {
    name: 'AI Career Path Guidance System',
    tag: 'AI · 2024',
    summary: 'An AI-driven system that gives personalized career recommendations based on a user’s skills and preferences.',
    bullets: [
      'Personalized career recommendations',
      'Based on user skills and preferences',
    ],
    stack: ['Python'],
    image: '',
    icon: 'compass',
    demo: '',
    code: '',
  },
];

export const education = [
  { degree: 'BSc (Hons) in Information Technology', school: 'Department of Industrial Management, Faculty of Science, University of Kelaniya', period: '2023 – 2026', note: '' },
  { degree: 'Full Stack Developer Course', school: 'Centre for Open and Distance Learning (CODL), University of Moratuwa', period: '2022', note: 'Front-end web development · Server-side programming · Python' },
];

export const certifications = [
  { title: 'Machine Learning Operations (MLOps) for Generative AI', issuer: 'Google Cloud · 2025', body: 'Deploying, managing, monitoring and maintaining generative AI models with Google Cloud.', href: '' },
  { title: 'Python Project for Data Science', issuer: 'Coursera · 2025', body: 'Pandas, NumPy, Matplotlib, Seaborn, automation scripts and basic ML concepts.', href: '' },
  { title: 'Tools for Data Science, AI and Development', issuer: 'Coursera · 2024', body: 'Python and R for AI, cloud for data science (AWS, IBM Watson), TensorFlow and PyTorch.', href: '' },
  { title: 'Web Design and Development', issuer: 'IT Digital Learning Hub · 2023', body: 'HTML, CSS, JavaScript and Bootstrap.', href: '' },
];
