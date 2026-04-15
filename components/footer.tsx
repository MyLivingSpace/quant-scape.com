import Link from "next/link";
import { siteConfig, navigation, footer as footerContent } from "@/data/site-content";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800/60 bg-[#070B12]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4">
              <span className="text-lg font-bold text-gray-100 tracking-tight">{siteConfig.shortName}</span>
            </div>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed">{footerContent.tagline}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">Navigation</h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-gray-400 hover:text-gray-100 transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href={`mailto:${siteConfig.email}`} className="hover:text-cyan-400 transition-colors">{siteConfig.email}</a></li>
              <li><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-cyan-400 transition-colors">{siteConfig.phone}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800/40">
          <p className="text-xs text-gray-600">{footerContent.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
