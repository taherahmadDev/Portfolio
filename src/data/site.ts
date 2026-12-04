const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (vercelProductionUrl ? `https://${vercelProductionUrl}` : "https://taherahmad.vercel.app");
const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");

export const site = {
  name: "Taher Ahmad",
  fullName: "Taher Ahmad Sagaff Bin Somait",
  nameAr: "طاهر أحمد",
  role: "Senior Front-End Developer",
  location: "Mukalla, Hadhramout, Yemen",
  title: "Taher Ahmad | Senior Front-End & Full-Stack Developer",
  description:
    "Senior front-end developer and technical consultant in Mukalla, Yemen, building React and Next.js applications for ERP, POS, education, and public-sector platforms.",
  url: normalizedSiteUrl,
  portrait: { src: "/images/taher-ahmad.png", width: 460, height: 460, alt: "Portrait of Taher Ahmad" },
  cvPath: "/Taher-Ahmad-CV.pdf",
  githubUrl: "https://github.com/taherahmadDev",
  linkedinUrl: "https://www.linkedin.com/in/taher-ahmad-72787396/",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "taherahmad20@gmail.com",
  gaId: process.env.NEXT_PUBLIC_GA_ID?.trim() || undefined,
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || undefined,
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  keywords: [
    "Taher Ahmad",
    "Taher Ahmad Sagaff Bin Somait",
    "طاهر أحمد",
    "Senior Front-End Developer",
    "Full-Stack Web Developer",
    "Technical Consultant",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "ASP.NET Core Developer",
    "NestJS",
    "Enterprise ERP Frontend",
    "Web Design and Programming",
    "Software Developer Yemen",
  ],
  whatsapp: {
    raw: "967733741231",
    display: "+967 733 741 231",
    url: "https://wa.me/967733741231",
    tel: "tel:+967733741231",
  },
  phones: [
    {
      label: "WhatsApp & Mobile",
      display: "+967 733 741 231",
      tel: "tel:+967733741231",
      whatsappUrl: "https://wa.me/967733741231",
    },
    {
      label: "Phone & Mobile",
      display: "+967 775 696 638",
      tel: "tel:+967775696638",
    },
  ],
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
