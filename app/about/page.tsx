import type { Metadata } from "next";
import { about } from "@/data/site-content";
import SectionHeading from "@/components/section-heading";
import ContactCta from "@/components/contact-cta";

export const metadata: Metadata = { title: "About", description: "QuantScape LLC — pioneers in hydro-cooling O&M across North America." };

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#0A0E17] pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="About QuantScape" title={about.headline} description={about.intro} align="left" />
        </div>
      </section>
      <section className="bg-[#0A0E17] pb-20">
        <div className="mx-auto max-w-7xl px-6"><div className="max-w-3xl"><p className="text-base text-gray-400 leading-relaxed sm:text-lg">{about.story}</p></div></div>
      </section>
      <section className="bg-[#080C14] py-16 border-y border-gray-800/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {about.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-cyan-400 font-mono tracking-tight sm:text-4xl">{stat.value}</div>
                <div className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#0A0E17] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-cyan-400 font-mono mb-10">Our Operating Principles</h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value) => (
              <div key={value.title} className="rounded-lg border border-gray-800/60 bg-gray-900/30 p-7">
                <h4 className="text-base font-semibold text-gray-100 mb-3">{value.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#0A0E17] pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-cyan-400 font-mono mb-10">Company Timeline</h3>
          <div className="relative border-l border-gray-800 pl-8 space-y-12">
            {[
              { date: "Q1 2024", title: "Company Founded", text: "QuantScape LLC established to address the growing demand for specialized hydro-cooling O&M services in North America." },
              { date: "2024", title: "Multi-State Operations", text: "Expanded to active deployments across Oklahoma, Kentucky, and Alabama, supporting hydro-cooling containers up to 180 MW." },
              { date: "2025", title: "205 MW Technical Support", text: "Delivered technical support for a 205 MW DCRACK deployment in Texas — our largest single-site engagement to date." },
              { date: "2026", title: "Continued Growth", text: "Active operations in 8+ states with ongoing engagements in Kentucky and Alabama. Expanding service capabilities and team." },
            ].map((item) => (
              <div key={item.date}>
                <div className="absolute -left-1.5 mt-1 h-3 w-3 rounded-full border-2 border-cyan-500 bg-[#0A0E17]" />
                <div className="text-xs font-semibold text-cyan-400 font-mono mb-2">{item.date}</div>
                <h4 className="text-base font-semibold text-gray-200 mb-1">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
