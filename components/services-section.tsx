import Link from "next/link";
import { Thermometer, Container, Monitor, Wrench, Truck, TrendingUp } from "lucide-react";
import { services } from "@/data/site-content";
import SectionHeading from "./section-heading";

const iconMap: Record<string, React.ElementType> = { Thermometer, Container, Monitor, Wrench, Truck, TrendingUp };

export default function ServicesSection() {
  return (
    <section className="bg-[#0A0E17] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="Services" title="Full-Stack Infrastructure Support" description="From daily operations to large-scale deployments, we cover every aspect of high-density computing facility management." />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Wrench;
            return (
              <div key={service.id} className="group rounded-lg border border-gray-800/60 bg-gray-900/30 p-8 transition-all duration-300 hover:border-cyan-500/30 hover:bg-gray-900/50">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-cyan-500/10 text-cyan-400"><Icon className="h-5 w-5" /></div>
                <h3 className="text-lg font-semibold text-gray-100 mb-3">{service.shortTitle}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{service.summary}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link href="/services" className="inline-flex items-center text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
            View all service details
            <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
