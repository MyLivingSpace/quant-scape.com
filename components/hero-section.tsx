import Link from "next/link";
import { hero } from "@/data/site-content";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A0E17] pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900/50 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-medium text-gray-400 tracking-wide">Operations &amp; Maintenance — North America</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-50 sm:text-5xl lg:text-6xl">{hero.headline}</h1>
          <p className="mt-6 text-lg text-gray-400 leading-relaxed max-w-2xl sm:text-xl">{hero.subheadline}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link href={hero.primaryCta.href} className="inline-flex items-center justify-center rounded-md bg-cyan-500 px-6 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-cyan-400">{hero.primaryCta.label}</Link>
            <Link href={hero.secondaryCta.href} className="inline-flex items-center justify-center rounded-md border border-gray-700 px-6 py-3 text-sm font-semibold text-gray-300 transition-colors hover:border-gray-600 hover:text-gray-100">{hero.secondaryCta.label}</Link>
          </div>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-px rounded-lg border border-gray-800/60 bg-gray-800/30 sm:grid-cols-4">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="bg-[#0A0E17] px-6 py-6 first:rounded-l-lg last:rounded-r-lg">
              <div className="text-2xl font-bold text-gray-100 font-mono tracking-tight">{stat.value}</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
