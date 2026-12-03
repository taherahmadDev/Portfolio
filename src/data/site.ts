const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Taher Ahmad",
  nameAr: "طاهر أحمد",
  role: "Senior Front-End Developer",
  location: "Mukalla, Hadhramout, Yemen",
  title: "Taher Ahmad | Senior Front-End & Full-Stack Developer",
  description:
    "Senior front-end developer and technical consultant in Mukalla, Yemen, building React and Next.js applications for ERP, POS, education, and public-sector platforms.",
  url: process.env.NEXT_PUBLIC_SITE_URL || (vercelProductionUrl ? `https://${vercelProductionUrl}` : "http://localhost:3000"),
  portrait: { src: "/images/taher-ahmad.png", width: 460, height: 460, alt: "Portrait of Taher Ahmad" },
  cvPath: "/Taher-Ahmad-CV.pdf",
  githubUrl: "https://github.com/taherahmadDev",
  linkedinUrl: "https://www.linkedin.com/in/taher-ahmad-72787396/",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined,
} as const;

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "contact", label: "Contact" },
] as const;

export const heroFacts = [
  { value: "10+", label: "years in web & IT delivery" },
  { value: "35+", label: "websites & apps delivered" },
  { value: "15+", label: "university sites led" },
] as const;
