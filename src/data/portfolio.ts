export const personalInfo = {
  name: "Muhammad Mohsin",
  title: "Full-Stack Engineer",
  tagline: "Building scalable web apps with modern stacks & AI-driven workflows",
  email: "mohsinpakmughal@gmail.com",
  phone: "+92 322 4118400",
  location: "Lahore, Pakistan",
  linkedin: "https://www.linkedin.com/in/muhammad-mohsin",
  summary:
    "Full-Stack Engineer with 3+ years of experience building scalable web applications. Proficient in AWS, Node.js, TypeScript, and modern frameworks (React, Next.js), with hands-on deployment expertise on Vercel and DigitalOcean. Specialized in the MERN stack and AI workflow optimization for large language models. Passionate about bridging software engineering with cutting-edge AI to deliver intelligent, high-performance solutions.",
};

export const skills = [
  {
    category: "Languages & Databases",
    items: [
      "JavaScript",
      "TypeScript",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Sequelize",
      "Prisma",
      "GraphQL",
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "MERN Stack",
      "Node.js",
      "React.js",
      "Next.js",
      "Nest.js",
      "Express.js",
      "Laravel",
      "Redux",
      "React Query",
      "Tailwind CSS",
      "MUI",
      "Ant Design",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, SNS, RDS, Lambda)",
      "DigitalOcean",
      "Heroku",
      "Vercel",
      "SSL",
      "GitHub",
      "GitLab",
      "BitBucket",
    ],
  },
  {
    category: "Tools & Integrations",
    items: [
      "Shopify Headless",
      "Sanity CMS",
      "Stripe",
      "Apple Pay",
      "Twilio",
      "BullMQ",
      "WebSockets",
      "HubSpot",
      "Supabase",
      "n8n",
      "Postman",
      "Jira",
    ],
  },
];

export const softSkills = [
  "Communication",
  "Problem-Solving",
  "Collaboration & Mentoring",
  "Time Management",
  "Adaptability",
  "Strategic Thinking",
  "Attention to Detail",
];

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  type?: string;
  projects: {
    name: string;
    highlights: string[];
    tags?: string[];
  }[];
};

export const experience: Experience[] = [
  {
    company: "Innovate Softwares",
    role: "Full Stack Developer",
    location: "Lahore",
    period: "July 2024 – Present",
    type: "Hybrid",
    projects: [
      {
        name: "Mod Lighting",
        tags: ["Shopify Headless", "Next.js", "Sanity CMS", "React"],
        highlights: [
          "Built and maintained a headless Shopify storefront with custom shopping, account, and content experiences.",
          "Implemented core commerce flows: cart, wishlist, login, order tracking, search, and product discovery.",
          "Developed B2B programs including trade forms, ambassador flows, loyalty, referral, and warranty activation.",
          "Integrated Sanity CMS for dynamic marketing and commerce pages without rebuilding the storefront.",
          "Connected third-party tools: Swym, Rebuy, Okendo, Klaviyo, Rivo, Elevar, and analytics tracking.",
        ],
      },
      {
        name: "Auto-CRM",
        tags: ["Next.js", "CRM", "PostgreSQL", "Role-Based Access"],
        highlights: [
          "Built a full-stack automobile CRM for service and operations management.",
          "Created modules for customers, vehicles, appointments, work orders, vendors, inventory, and team management.",
          "Implemented scheduling with calendar views, drag-and-drop booking, and appointment dispatch workflows.",
          "Developed secure auth, onboarding flows, dashboards, and reusable UI components for daily operations.",
        ],
      },
      {
        name: "Developments.ca",
        tags: ["Supabase", "HubSpot", "n8n", "Lead Management"],
        highlights: [
          "Engineered lead capture and routing workflows using Supabase, HubSpot, LeadConnector, and n8n.",
          "Built webhook-driven automation for lead intake, qualification, assignment, and fallback handling.",
          "Implemented UTM tracking and lead metadata collection for improved attribution and reporting.",
          "Reduced manual triage by automating lead handling and standardizing CRM data normalization.",
        ],
      },
    ],
  },
  {
    company: "Crecentech",
    role: "Full Stack Developer",
    location: "Lahore",
    period: "March 2023 – June 2024",
    projects: [
      {
        name: "Gecora (POS & Marketplace)",
        tags: ["Laravel", "React", "TypeScript", "Tailwind"],
        highlights: [
          "Designed and implemented Gecora using Laravel and React, boosting retail operational efficiency by 20%.",
          "Integrated Vite, Tailwind, Headless UI, React Query, and TypeScript, reducing dev time by 15%.",
          "Integrated Stripe and Apple Pay, increasing transaction volume by 30%.",
          "Coordinated POS and marketplace capabilities, increasing consumer satisfaction by 25%.",
        ],
      },
      {
        name: "Trace (Shopify Management)",
        tags: ["Node.js", "React", "PostgreSQL", "Shopify"],
        highlights: [
          "Managed Shopify stores for luxury, sneaker, and consignment clients with a centralized inventory system.",
          "Streamlined inventory process, achieving a 25% decrease in stock inconsistencies.",
          "Optimized order workflows for 20% faster fulfillment and 15% fewer errors.",
          "Implemented real-time tracking, increasing customer retention by 30%.",
        ],
      },
      {
        name: "Morize (Fintech)",
        tags: ["Next.js", "PostgreSQL", "Zumrails", "Flinks"],
        highlights: [
          "Led development of a fintech app for credit cards and loan systems using Next.js and PostgreSQL.",
          "Integrated Zumrails payment processor for Canadian and U.S. loan processing.",
          "Implemented Flinks for KYC verification, enhancing compliance and user trust.",
          "Reduced loan approval times by 30% with a secure real-time transaction backend.",
        ],
      },
    ],
  },
  {
    company: "Ultra Codes",
    role: "MERN Stack Developer",
    location: "Pakistan",
    period: "Dec 2022 – March 2023",
    projects: [
      {
        name: "TechBazaar (POS & Marketplace)",
        tags: ["Node.js", "MySQL", "React", "Express"],
        highlights: [
          "Developed a POS system for a tech accessories marketplace (phones, laptops, desktops).",
          "Built a reports dashboard with sales performance, inventory levels, and customer trend insights.",
          "Designed efficient order management for quick processing and tracking of customer orders.",
          "Increased customer satisfaction and conversion rates by 25% with optimized UX.",
        ],
      },
    ],
  },
];

export type FeaturedProject = {
  name: string;
  description: string;
  tags: string[];
  url?: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    name: "Mod Lighting",
    description:
      "Headless Shopify storefront with custom shopping, account, and content experiences — cart, wishlist, B2B trade flows, and Sanity CMS-driven marketing pages.",
    tags: ["Shopify Headless", "Next.js", "Sanity CMS", "React"],
    url: "https://www.mod-lighting.com",
  },
  {
    name: "Developments.ca",
    description:
      "Lead capture and routing platform for Canadian pre-construction real estate — webhook automation with Supabase, HubSpot, LeadConnector, and n8n.",
    tags: ["Supabase", "HubSpot", "n8n", "Lead Management"],
    url: "https://www.developments.ca",
  },
  {
    name: "TechBazaar",
    description:
      "POS and marketplace for tech retail with seller portal, smooth integration, and effective data entry — built with Node.js, MySQL, React, and Next.js.",
    tags: ["Next.js", "Node.js", "MySQL", "React"],
  },
  {
    name: "Morize",
    description:
      "Integrated fintech platform for credit cards and loans with real-time transactions, Zumrails payments, and Flinks KYC verification.",
    tags: ["Next.js", "PostgreSQL", "Fintech", "KYC"],
  },
];

export const interests = ["Artificial Intelligence", "Workflow Automation", "Headless Commerce"];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
