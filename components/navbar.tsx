"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, navigation } from "@/data/site-content";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-800/60 bg-[#0A0E17]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold text-gray-100 tracking-tight">
          {siteConfig.shortName}
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={cn(
              "text-sm font-medium transition-colors duration-200",
              pathname === item.href ? "text-cyan-400" : "text-gray-400 hover:text-gray-100"
            )}>{item.label}</Link>
          ))}
          <Link href="/contact" className="ml-2 inline-flex items-center rounded-md bg-cyan-500 px-4 py-2 text-sm font-semibold text-gray-950 transition-colors hover:bg-cyan-400">
            Get in Touch
          </Link>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-gray-400 hover:text-gray-100" aria-label="Toggle menu">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-800/60 bg-[#0A0E17]/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-4">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={cn(
                "text-base font-medium py-2 transition-colors",
                pathname === item.href ? "text-cyan-400" : "text-gray-400 hover:text-gray-100"
              )}>{item.label}</Link>
            ))}
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="mt-2 inline-flex items-center justify-center rounded-md bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-gray-950 hover:bg-cyan-400">
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
