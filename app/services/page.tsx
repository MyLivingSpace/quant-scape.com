import type { Metadata } from "next";
import { Thermometer, Container, Monitor, Wrench, Truck, TrendingUp, CheckCircle2 } from "lucide-react";
import { services } from "@/data/site-content";
import SectionHeading from "@/components/section-heading";
import ContactCta from "@/components/contact-cta";

export const metadata: Metadata = { title: "Services", description: "Full-stack O&M services for air-cooling and hydro-cooling mining facilities." };

const iconMap: Record<string, React.ElementType> = { Thermometer, Container, Monitor, Wrench, Truck, TrendingUp };

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[#0A0E17] pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Our Services" title="End-to-End Infrastructure Services" description="From initial deployment through ongoing operations, we provide the technical expertise and operational discipline that high-density computing facilities require." align="left" />
        </div>
      </section>
      <section className="bg-[#0A0E17] pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] ?? Wrench;
              const isEven = index % 2 === 0;
              return (
                <div key={service.id} id={service.id} className="scroll-mt-24">
                  <div className={`grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start ${!isEven ? "lg:[direction:rtl]" : ""}`}>
                    <div className={!isEven ? "lg:[direction:ltr]" : ""}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-cyan-500/10 text-cyan-400"><Icon className="h-5 w-5" /></div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 font-mono">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-100 tracking-tight mb-4">{service.title}</h3>
                      <p className="text-base text-gray-400 leading-relaxed">{service.description}</p>
                    </div>
                    <div className={`rounded-lg border border-gray-800/60 bg-gray-900/30 p-8 ${!isEven ? "lg:[direction:ltr]" : ""}`}>
                      <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-6">Key Deliverables</h4>
                      <ul className="space-y-4">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm text-gray-300">
                            <CheckCircle2 className="h-4 w-4 text-cyan-500 mt-0.5 shrink-0" />{item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {index < services.length - 1 && <div className="mt-20 border-t border-gray-800/40" />}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
