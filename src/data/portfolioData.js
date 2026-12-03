export const personalData = {
  name: 'Lawrence Borabo',
  shortName: 'L. BORABO',
  role: 'Junior Web Developer',
  location: 'Dagupan City, PH',
  workMode: 'Remote / Hybrid / On-Site',
  coordinates: '16.0433° N, 120.3333° E',
  stack: 'PHP, WordPress, JavaScript, MySQL',
  version: 'v2.6',
  year: '2026',
  status: 'AVAILABLE FOR OPPORTUNITIES',
  resumePolicy:
    'Full CV, detailed project walkthroughs, and references are shared privately upon direct inquiry.',
  bio: [
    'I am a Junior Web Developer with a background in Information Technology, database operations, technical support, and web development. My experience combines practical business IT operations with hands-on software development, allowing me to approach technical problems from both a development and systems perspective.',
    'My background in IT operations and database administration influences how I approach software development. I consider not only how an application looks and behaves, but also how its data is handled, how branch systems stay synchronized, and how it performs under real-world conditions.',
  ],
  education: {
    degree: 'BS Information Technology (BSIT)',
    institution: 'Universidad de Dagupan',
    period: '2020 – 2024',
    certification: 'Computer Systems Servicing NC II',
  },
  contact: {
    email: 'borabolawrence@gmail.com',
    linkedin: 'https://www.linkedin.com/in/lawrence-borabo/',
    github: 'https://github.com/borabolawrence',
    githubUsername: 'borabolawrence',
  },
}

export const heroData = {
  kineticWords: ['ENGINEERING', 'DIGITAL', 'SYSTEMS'],
  subheading:
    'Junior Web Developer specializing in WordPress optimization plugins, high-performance PHP backends, and modern Next.js web applications.',
}

export const projectsData = [
  {
    id: 'kwip-image',
    caseStudyTag: 'Project 00',
    title: 'KWIP Image',
    theme: 'dark',
    repoUrl: 'https://github.com/borabolawrence/KWIP-Image',
    tagline: 'WordPress Image Optimization & WebP Delivery Plugin',
    techStack: ['WordPress Plugin Dev', 'PHP', 'Apache / LiteSpeed', 'WP-Cron', 'WebP'],
    description:
      'Unoptimized images cripple website loading performance. KWIP Image is an independently developed WordPress plugin designed to seamlessly convert and deliver optimized WebP images through server-level rewrite rules and background queues, while strictly preserving original files and ensuring compatibility with existing WordPress themes and the Media Library.',
    highlights: [
      'Server-level rewrite rules serve WebP directly without modifying Media Library image URLs.',
      'Non-destructive architecture: original JPEG and PNG files are strictly preserved.',
      'Background WP-Cron processing prevents admin dashboard freezing during bulk media uploads.',
    ],
    metrics: [
      {
        label: 'Original Request',
        value: '4–20ms',
        width: '100%',
        accent: false,
      },
      {
        label: 'WebP Request',
        value: '2–7ms',
        width: '30%',
        accent: true,
      },
    ],
    metricNote: 'Local benchmark comparing server-level WebP rewrite delivery against original JPEG/PNG asset requests.',
    architecture: {
      title: 'System Architecture',
      nodes: [
        { type: 'single', label: 'WP Media Library' },
        { type: 'connector', symbol: '↓' },
        {
          type: 'split',
          items: ['WP-Cron Queue', 'Locking & Retries'],
        },
        { type: 'connector', symbol: '↓' },
        { type: 'single', label: 'Local WebP Conversion (FS API)' },
        { type: 'connector', symbol: '↓' },
        { type: 'single', label: 'Apache / LiteSpeed Rules', highlight: true },
      ],
    },
  },
  {
    id: 'invite-me',
    caseStudyTag: 'Project 01',
    title: 'Invite Me',
    theme: 'light',
    tagline: '"Making Invitation Digitally, Easy, and Beautiful"',
    techStack: ['Next.js App Router', 'React', 'Tailwind CSS', 'Prisma ORM', 'PostgreSQL'],
    description: [
      'An independently developed digital invitation builder prioritizing a frictionless experience. It decouples the complex canvas-based document editor from a lightweight, high-performance public rendering engine with unique shareable URLs.',
      'Technically, it relies on strict relational data management via Prisma ORM, server-side capabilities of Next.js, and automated image processing to protect privacy and ensure rapid load times for guest RSVPs.',
    ],
    highlights: [
      'Decoupled architecture: separates heavy visual canvas editing from ultra-fast public guest RSVP pages.',
      'Relational data integrity: automated schema enforcement and real-time headcount tracking with Prisma.',
      'Automated asset processing: dynamic image compression ensures sub-second mobile page loads.',
    ],
    accessNote: 'Private repository — live walkthrough & architecture review available upon request.',
    flowDiagram: {
      title: 'Application Flow',
      steps: [
        { label: 'CREATOR', sub: 'Canvas Editor' },
        { label: 'CORE (Next.js)', sub: 'Data & Image Opt.' },
        { label: 'GUEST', sub: 'Public Slug / RSVP' },
      ],
    },
  },
  {
    id: 'kwip-animation',
    caseStudyTag: 'Project 02',
    title: 'KWIP Animation',
    theme: 'dark',
    repoUrl: 'https://github.com/borabolawrence/KWIP-Animation',
    tagline: 'Visual Point-and-Click GSAP Animation Builder for WordPress',
    techStack: ['WordPress Plugin Dev', 'PHP', 'GSAP', 'React (WP Admin)', 'REST API'],
    description:
      'Complex scroll animations often require heavy custom scripting or bloat page performance through bulky visual builders. KWIP Animation is an independently developed, theme-agnostic WordPress plugin featuring a React-powered visual iframe inspector. It allows creators to visually point, click, and bind GSAP animations to any DOM element, while loading zero builder code on the public frontend for peak Core Web Vitals.',
    highlights: [
      'Zero-bloat public runtime: ships under 4 KB overhead with zero visual builder code to visitors.',
      'Visual iframe inspector: point-and-click animation authoring inside native WordPress admin.',
      'Theme-agnostic: binds GSAP ScrollTrigger timelines cleanly to any existing theme or block structure.',
    ],
    metrics: [
      {
        label: 'Public Frontend Overhead',
        value: '< 4 KB',
        width: '15%',
        accent: true,
      },
      {
        label: 'Visual Builder Bloat',
        value: '0 KB (Admin Only)',
        width: '100%',
        accent: false,
      },
    ],
    architecture: {
      title: 'Decoupled Motion Pipeline',
      nodes: [
        { type: 'single', label: 'WP Admin (React Inspector)' },
        { type: 'connector', symbol: '↓' },
        {
          type: 'split',
          items: ['Iframe Bridge (postMessage)', 'Config REST API'],
        },
        { type: 'connector', symbol: '↓' },
        { type: 'single', label: 'Post Meta JSON Storage' },
        { type: 'connector', symbol: '↓' },
        { type: 'single', label: 'Zero-Bloat Public Runtime', highlight: true },
      ],
    },
  },
  {
    id: 'enterprise-dam-sync',
    caseStudyTag: 'Project 03 // Enterprise Systems',
    title: 'Internal DAM & Branch Sync',
    theme: 'light',
    tagline: 'Role-Based WordPress Asset Manager & Multi-Branch Reporting Pipeline',
    techStack: [
      'PHP & WordPress API',
      'Custom SQL',
      'RBAC',
      'MySQL Binary Replication',
      'PowerShell & XML',
      'TAP VPN',
    ],
    description: [
      'Built and maintained production internal systems for multi-branch retail operations—spanning an internal WordPress Digital Asset Management plugin with Role-Based Access Control (RBAC) and custom SQL queries against the WordPress database.',
      'Complemented application development with automated PowerShell retail sales and inventory reporting (SQL → XML → Excel VLOOKUP/Pivot Tables) backed by MySQL binary replication and TAP VPN branch-to-main-server synchronization.',
    ],
    highlights: [
      'Granular RBAC permissions: enforces role-scoped asset access and upload workflows inside WordPress.',
      'Automated reporting pipeline: PowerShell executes optimized SQL queries, exports structured XML, and feeds supplier-ready Excel workbooks.',
      'Resilient branch sync: MySQL binary replication over TAP VPN certificates and domain integration keeps branch records consistent.',
    ],
    accessNote:
      'Proprietary enterprise system — sanitized architecture walkthrough available upon inquiry.',
    architecture: {
      title: 'Enterprise Systems Architecture',
      nodes: [
        { type: 'single', label: 'Branch DBs (TAP VPN + Domain)' },
        { type: 'connector', symbol: '↓' },
        {
          type: 'split',
          items: ['MySQL Binary Replication', 'PowerShell → SQL → XML'],
        },
        { type: 'connector', symbol: '↓' },
        { type: 'single', label: 'WP DAM Plugin (PHP + Custom SQL)' },
        { type: 'connector', symbol: '↓' },
        { type: 'single', label: 'RBAC Access & Supplier Reports', highlight: true },
      ],
    },
  },
]

export const skillsMatrix = {
  frontend: [
    'HTML5 / CSS3',
    'JavaScript (ES6+)',
    'React.js',
    'Next.js (App Router)',
    'Tailwind CSS',
    'GSAP (GreenSock)',
  ],
  backend: [
    'PHP',
    'WordPress Plugin Development',
    'WordPress API & Custom Themes',
    'Role-Based Access Control (RBAC)',
    'Digital Asset Management',
    'Next.js Server Actions & REST APIs',
  ],
  database: [
    'MySQL & WordPress Database',
    'MySQL Binary Replication',
    'PostgreSQL',
    'SQL Query Optimization',
    'Prisma ORM',
    'XML Data Pipelines',
  ],
  tools: [
    'PowerShell Automation',
    'TAP VPN & Domain Integration',
    'Apache & LiteSpeed Servers',
    'Excel (VLOOKUP, Pivot Tables)',
    'Git & GitHub',
    'Ticket-Based Technical Support',
  ],
}

export const experienceData = [
  {
    period: 'SEP 2026 – PRESENT',
    role: 'Junior Web Developer | MIS Associate',
    company: 'Guanzon Group of Companies',
    description:
      'Build and maintain internal web applications and custom WordPress plugins within the company’s PHP, JavaScript, HTML5, CSS3, and MySQL stack.',
    highlights: [
      'Developed an internal WordPress plugin for managing company digital assets using PHP, the WordPress API, and custom SQL queries against the WordPress database.',
      'Implemented Role-Based Access Control (RBAC) to enforce granular user permissions across internal application workflows.',
      'Integrated GSAP for interface animations, cutting down custom CSS overhead while keeping UI transitions responsive.',
      'Develop and maintain vanilla PHP, HTML, CSS, and JavaScript web applications aligned with internal operational needs.',
    ],
    stack: ['PHP', 'WordPress API', 'Custom SQL', 'RBAC', 'JavaScript', 'GSAP'],
  },
  {
    period: 'MAR 2025 – SEP 2026',
    role: 'MIS Associate | Technical Support',
    company: 'Guanzon Group of Companies',
    description:
      'Owned retail data reporting automation, multi-branch MySQL database operations, secure branch-to-main-server networking, and ticket-based systems support.',
    highlights: [
      'Automated retail sales and inventory reporting with a PowerShell script executing optimized SQL queries, exporting structured XML datasets, and generating supplier-ready Excel reports (VLOOKUP, Pivot Tables).',
      'Configured and monitored branch database servers with MySQL binary replication for reliable multi-branch data consistency.',
      'Established secure branch-to-main-server connectivity using TAP VPN certificates and domain integration.',
      'Resolved ticket-based operational issues by troubleshooting branch systems and correcting database records.',
    ],
    stack: ['MySQL Replication', 'PowerShell', 'SQL', 'XML', 'Excel', 'TAP VPN'],
  },
]
