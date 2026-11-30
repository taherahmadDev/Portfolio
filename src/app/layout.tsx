import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taher Ahmad | Full Stack Developer",
  description: "Selected software development work across enterprise applications, web platforms, and frontend engineering.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  openGraph: {
    title: "Taher Ahmad | Full Stack Developer",
    description: "Selected software development work across enterprise applications, web platforms, and frontend engineering.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}