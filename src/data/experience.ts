export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  highlights: string[];
};

// Source: "Taher Ahmad CV - English.pdf" (public/Taher-Ahmad-CV.pdf). Keep in sync with the CV.
export const experience: Experience[] = [
  {
    company: "Business World Company",
    role: "Senior Front-End Developer",
    period: "Jan 2026 — Present",
    location: "Remote",
    current: true,
    highlights: [
      "Deliver production business applications with React and Vite, turning Figma designs into reusable component libraries and REST API-driven workflows.",
      "Architect and develop Rawashin, a role-based business management platform with dashboards for partners, POS operators, merchants, and administrators.",
    ],
  },
  {
    company: "Misbar Tech",
    role: "Front-End Developer",
    period: "2024 — May 2026",
    location: "Remote · Yemen",
    current: false,
    highlights: [
      "Built modular ERP interfaces with Next.js and TypeScript across Sales, Purchase, Accounting, POS, Administration, and Inventory.",
      "Created reusable dashboards and multi-step business forms from Figma prototypes, with client-side validation and REST API integration.",
    ],
  },
  {
    company: "Ministry of Education Office — Hadhramout",
    role: "Technical Consultant",
    period: "2024 — Present",
    location: "Hadhramout, Yemen",
    current: true,
    highlights: [
      "Advise on educational and administrative digital transformation, defining technical specifications and system architecture.",
      "Oversee electronic portals, operational systems, and databases, and build Power BI and Excel KPI dashboards for leadership.",
    ],
  },
  {
    company: "Hadhramout University — IT Center",
    role: "Head of Web Gate Development Team",
    period: "Jan 2021 — Present",
    location: "Remote",
    current: true,
    highlights: [
      "Lead a five-person team that builds and maintains 15+ university websites and OJS academic journal platforms.",
      "Raised web performance scores from 85% to 95% and technical SEO scores from 80% to 90%.",
    ],
  },
  {
    company: "Badgideg Real Estate Development",
    role: "Web Developer & Digital Marketing Specialist",
    period: "May 2019 — Sep 2020",
    location: "Yemen",
    current: false,
    highlights: ["Built and maintained real-estate websites and campaign landing pages for property marketing and lead generation."],
  },
  {
    company: "Freelance & Smart-ITechs for IT Solutions",
    role: "Front-End & Web Solutions Developer",
    period: "Oct 2011 — Present",
    location: "Remote",
    current: true,
    highlights: [
      "Designed and delivered 35+ websites and web applications across business, education, e-commerce, and operations.",
      "Run production hosting, domains, DNS, SSL, email services, migrations, and backups for clients.",
    ],
  },
];

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Vite", "React Native", "Expo", "HTML & CSS"] },
  { title: "UI & architecture", items: ["Figma to code", "Tailwind CSS", "Component libraries", "Responsive design", "Accessibility", "Role-based access UI"] },
  { title: "Backend & data", items: ["REST APIs", "NestJS", "ASP.NET Core", "C# / .NET 10", "PostgreSQL", "SQL Server", "MySQL"] },
  { title: "Delivery & quality", items: ["Git & GitHub", "CI/CD", "Code review", "Performance", "Technical SEO", "Agile / Scrum", "Power BI", "Hosting & DNS"] },
] as const;

export const education = [
  { label: "Education", value: "B.Sc. Telecommunication Engineering", detail: "Sheba University · 2009 — 2013" },
  { label: "Certification", value: "English Diploma & TOEFL", detail: "Yemen American Language Institute · 2009" },
  { label: "Languages", value: "Arabic, English, French", detail: "Native · Excellent · Fair" },
] as const;
