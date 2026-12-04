export type Project = {
  slug: string;
  name: string;
  category: string;
  role: string;
  roleBadge?: string;
  roleDetail?: string;
  teamCollaboration?: boolean;
  summary: string;
  overview: string;
  contribution: string[];
  stack: string[];
  architecture: string;
  scopeNote: string;
};

export type WebsiteShowcaseCategory = {
  title: string;
  scope: string;
  detail: string;
};

export const websiteShowcaseCategories: WebsiteShowcaseCategory[] = [
  {
    title: "Corporate & Business Websites",
    scope: "UI/UX Design · Full Builds",
    detail: "Custom company profiles, service showcases, and bilingual Arabic/English websites built from Figma to production.",
  },
  {
    title: "University & OJS Portals (15+)",
    scope: "Team Lead · Optimization",
    detail: "Institutional sites and academic journal portals led with a five-member team, raising performance from 85% to 95% and SEO from 80% to 90%.",
  },
  {
    title: "Real-Estate & Landing Pages",
    scope: "Campaigns · Lead Generation",
    detail: "Property showcase sites and focused marketing landing pages designed for clarity, mobile responsiveness, and inquiries.",
  },
  {
    title: "Commercial & Custom Platforms",
    scope: "35+ Sites · Hosting & Ops",
    detail: "End-to-end delivery across e-commerce, educational portals, and client websites including domains, DNS, SSL, and maintenance.",
  },
];

export const projects: Project[] = [
  {
    slug: "sentinelforge",
    name: "SentinelForge",
    category: "IoT Security & SBOM Platform",
    role: "Full Development",
    summary: "A platform concept for managing IoT device information, software bills of materials, and component-level security visibility.",
    overview: "SentinelForge is a layered application focused on IoT device records, firmware information, SBOM data, and vulnerability analysis. The solution separates core domain logic, application workflows, infrastructure concerns, API delivery, and background processing.",
    contribution: [
      "Designed and implemented the .NET application structure across Domain, Application, Infrastructure, API, Worker, and Migrator projects.",
      "Developed backend capabilities for device and firmware information management.",
      "Implemented data workflows around SBOM records, component visibility, and vulnerability analysis.",
      "Worked with background processing and containerized development infrastructure."
    ],
    stack: [".NET 10", "ASP.NET Core", "C#", "React", "PostgreSQL", "Entity Framework Core", "Docker"],
    architecture: "Layered .NET solution with API and worker processes, backed by PostgreSQL and a React interface.",
    scopeNote: "Describes development scope; it does not imply that every capability has been independently verified in a production environment."
  },
  {
    slug: "advance-tpa",
    name: "Advance TPA",
    category: "Healthcare Insurance Management",
    role: "Full Development",
    summary: "A healthcare third-party administration system built around a .NET application and SQL Server data layer.",
    overview: "Advance TPA is an enterprise application for healthcare insurance administration. The solution uses ASP.NET Core, Entity Framework Core, and SQL Server, with a multi-project structure and REST-oriented API development.",
    contribution: [
      "Developed application functionality using ASP.NET Core and C#.",
      "Worked on the data-access layer, Entity Framework Core mappings, and database migrations.",
      "Implemented and maintained RESTful API capabilities.",
      "Contributed to solution organization across web, data, and shared components."
    ],
    stack: ["ASP.NET Core", "C#", "SQL Server", "Entity Framework Core", "REST APIs"],
    architecture: "Multi-project .NET solution organized around web, data, and shared application concerns.",
    scopeNote: "Project description intentionally excludes customer, insurer, policy, and operational data. It does not claim a completed production deployment."
  },
  {
    slug: "misbar-erp",
    name: "Misbar ERP",
    category: "Enterprise ERP Platform",
    role: "Frontend Development",
    roleBadge: "Frontend · Team",
    roleDetail: "Frontend Developer (Working with Team)",
    teamCollaboration: true,
    summary: "Modular enterprise ERP frontend built within a cross-functional team across Sales, Purchase, Accounting, POS, Inventory, and Administration.",
    overview: "Developed at Misbar Tech as a Frontend Developer collaborating closely with backend engineers, designers, and product stakeholders. Misbar ERP unifies core business modules—Sales, Purchase, Accounting, POS, POS Management, Inventory, and Administration—inside a modular Next.js and TypeScript web application.",
    contribution: [
      "Built modular ERP interfaces using Next.js, React, and TypeScript across Sales, Purchase, Accounting, POS, Inventory, and Administration modules.",
      "Translated Figma prototypes into reusable operational dashboards, data views, and multi-step business forms with client-side validation.",
      "Integrated frontend workflows with REST APIs in collaboration with the backend and product team.",
      "Standardized shared UI components and implementation patterns across modules to improve consistency and maintainability."
    ],
    stack: ["Next.js", "React", "TypeScript", "REST APIs", "Figma", "Modular UI"],
    architecture: "Domain-modular Next.js and TypeScript frontend sharing reusable form, dashboard, validation, and API integration layers.",
    scopeNote: "Developed as a Frontend Developer working within the Misbar Tech team. Backend services, database architecture, and broader platform modules were delivered collaboratively across the team."
  },
  {
    slug: "safrni",
    name: "Safrni",
    category: "Mobility & Transportation Platform",
    role: "Team Contribution",
    summary: "A multi-application mobility platform spanning web, mobile, backend services, and shared packages.",
    overview: "Safrni is developed as a team-based platform with a monorepo structure. Its application landscape includes a web experience, an Expo-based mobile application, NestJS services, and shared packages for API access, UI, types, and localization.",
    contribution: [
      "Contributed within a cross-functional development team to the platform's application ecosystem.",
      "Worked in a shared codebase spanning React web, React Native with Expo, and NestJS services.",
      "Used shared packages and workspace tooling to support consistency across applications."
    ],
    stack: ["React", "Vite", "TypeScript", "React Native", "Expo", "NestJS", "PostgreSQL", "Turborepo", "pnpm"],
    architecture: "Monorepo containing web, mobile, backend, and shared packages.",
    scopeNote: "This is a team contribution. The description does not attribute the entire platform or all application modules to one individual."
  },
  {
    slug: "rawashin",
    name: "Rawashin",
    category: "Enterprise Administration Dashboard",
    role: "Frontend Development",
    summary: "A role-oriented administration interface built with React and TypeScript for business operations.",
    overview: "Rawashin's frontend is organized around feature modules and shared application infrastructure. It uses TanStack Query for server state, Zustand for client state, and a centralized HTTP/session layer for authenticated API communication.",
    contribution: [
      "Developed frontend features using React 19, TypeScript, and Vite.",
      "Worked within a feature-oriented structure with shared UI and application utilities.",
      "Integrated API communication and session handling, including refresh-token flows and unauthorized-session behavior.",
      "Used type checking, linting, boundary checks, and production builds as part of the frontend quality workflow."
    ],
    stack: ["React 19", "TypeScript", "Vite", "MUI", "TanStack Query", "Zustand", "Axios", "React Router", "pnpm"],
    architecture: "Feature-based frontend with dedicated app, feature, shared, and library layers.",
    scopeNote: "Role is limited to frontend development; backend implementation is not attributed here."
  },
  {
    slug: "bab-rizq",
    name: "Bab Rizq",
    category: "Digital Marketplace & Business Platform",
    role: "Frontend Development",
    summary: "A multi-role web experience integrating with an existing backend through documented APIs.",
    overview: "Bab Rizq is a frontend application built with Next.js and React. It supports role-oriented user experiences, API integration, and Arabic/English interface requirements, including right-to-left layout behavior.",
    contribution: [
      "Developed frontend application features using Next.js, React, and TypeScript.",
      "Integrated the interface with existing backend services through API contracts.",
      "Worked with authentication, client-side state, and localization requirements.",
      "Supported Arabic and English presentation, including RTL layout."
    ],
    stack: ["Next.js", "React", "TypeScript", "Material UI", "NextAuth", "Redux Toolkit", "OpenAPI", "i18next"],
    architecture: "Next.js frontend with shared UI patterns, authentication integration, state management, and API contract-based communication.",
    scopeNote: "Role is limited to frontend development. The existing backend is not presented as personally developed."
  },
  {
    slug: "hms",
    name: "HMS",
    category: "Hotel Management Platform",
    role: "Frontend Development",
    summary: "A multi-application hotel management frontend organized as a pnpm and Turborepo workspace.",
    overview: "The HMS frontend workspace contains back-office and hotel-portal applications, supported by shared core, UI, and configuration packages. API types are generated from OpenAPI specifications.",
    contribution: [
      "Developed frontend application functionality using React, Vite, and TypeScript.",
      "Worked across the back-office and hotel-portal applications.",
      "Used shared workspace packages to keep common UI and application behavior consistent.",
      "Worked with OpenAPI-generated types and frontend code-quality tooling."
    ],
    stack: ["React", "Vite", "TypeScript", "pnpm", "Turborepo", "OpenAPI", "Biome", "ESLint"],
    architecture: "Monorepo with separate back-office and hotel-portal applications plus shared core, UI, and configuration packages.",
    scopeNote: "Role is limited to frontend development. The portfolio does not claim that all hotel modules are complete or production-ready."
  },
  {
    slug: "hic-education",
    name: "HIC Education Platform",
    category: "Modular ERP Frontend",
    role: "Frontend Development",
    summary: "A Frappe-integrated education frontend with a feature-oriented React architecture.",
    overview: "The HIC Education Platform frontend is built with React, Vite, and TypeScript and integrates with the Frappe ecosystem. The Academic application is documented; HR follows the same architectural direction and remains under development, alongside other planned modules.",
    contribution: [
      "Developed frontend functionality for the Academic application using React and TypeScript.",
      "Worked with a feature-oriented frontend structure and shared layout components.",
      "Integrated frontend communication with Frappe services, including HTTP and Socket.IO paths.",
      "Worked with the Frappe application asset and route integration approach."
    ],
    stack: ["React", "Vite", "TypeScript", "Frappe React SDK", "Frappe", "Socket.IO", "Yarn"],
    architecture: "React frontend served through a Frappe application, with feature modules, shared components, and a dedicated Frappe integration layer.",
    scopeNote: "Role is limited to frontend development. The Frappe backend and ongoing modules are not attributed as completed individual work."
  },
  {
    slug: "websites-design-development",
    name: "Website Design & Programming",
    category: "Custom Websites, Portals & Landing Pages",
    role: "Full Development",
    roleBadge: "Design & Code",
    roleDetail: "Web Designer & Full-Stack Developer",
    summary: "End-to-end UI/UX design, frontend programming, and deployment across 35+ business, institutional, academic, and real-estate websites.",
    overview: "Alongside enterprise web applications, I have designed, programmed, and launched more than 35 websites and institutional portals—spanning corporate and commercial sites, 15+ university websites and OJS academic journal portals, real-estate showcase and campaign landing pages, and public-sector web initiatives.",
    contribution: [
      "Designed custom visual layouts and responsive UI systems from wireframe and Figma concepts to production HTML, CSS, JavaScript, React, and Next.js code.",
      "Built bilingual Arabic (RTL) and English (LTR) websites tailored for corporate, educational, real-estate, and commercial organizations.",
      "Led web portal standards across 15+ university websites and OJS journal platforms, improving web performance scores from 85% to 95% and technical SEO from 80% to 90%.",
      "Managed end-to-end production delivery including hosting, domain configuration, DNS, SSL certificates, migrations, backups, and ongoing maintenance."
    ],
    stack: ["UI/UX Design", "Figma", "Next.js", "React", "TypeScript", "Tailwind CSS", "WordPress / OJS", "Technical SEO", "Hosting & SSL"],
    architecture: "Responsive, SEO-structured web builds ranging from static and CMS-driven institutional portals to custom Next.js and REST-backed websites with full RTL/LTR localization.",
    scopeNote: "Represents a multi-year portfolio of client, freelance, and institutional website engagements rather than a single codebase. University portal work was delivered while leading a five-member web development team."
  }
];
