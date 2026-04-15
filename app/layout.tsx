import type { Metadata } from "next";
import { siteConfig } from "@/data/site-content";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: ["mining infrastructure", "hydro cooling", "air cooling", "operations and maintenance", "high-density computing", "data center services", "ANTSPACE"],
  authors: [{ name: siteConfig.name }],
  openGraph: { type: "website", locale: "en_US", siteName: siteConfig.name, title: `${siteConfig.name} — ${siteConfig.tagline}`, description: siteConfig.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
