import Link from "next/link";
import { siteConfig } from "@/data/site-content";

export default function ContactCta() {
  return (
    <section className="bg-[#080C14] py-24 sm:py-32 border-t border-gray-800/40">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-cyan-400 font-mono">Ready to Start?</span>
        <h2 className="text-3xl font-bold tracking-tight text-gray-100 sm:text-4xl max-w-2xl mx-auto">Keep Your Infrastructure Running at Peak Performance</h2>
        <p className="mt-4 text-base text-gray-400 max-w-xl mx-auto leading-relaxed sm:text-lg">Whether you need ongoing O&amp;M support, a new deployment commissioned, or expert troubleshooting — QuantScape is ready.</p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact" className="inline-flex items-center justify-center rounded-md bg-cyan-500 px-8 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-cyan-400">Contact Us</Link>
          <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center justify-center rounded-md border border-gray-700 px-8 py-3 text-sm font-semibold text-gray-300 transition-colors hover:border-gray-600 hover:text-gray-100">{siteConfig.email}</a>
        </div>
      </div>
    </section>
  );
}
