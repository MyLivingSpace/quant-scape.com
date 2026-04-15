import { DollarSign, Clock, Shield, Headphones } from "lucide-react";
import { advantages } from "@/data/site-content";
import SectionHeading from "./section-heading";

const iconMap: Record<string, React.ElementType> = { DollarSign, Clock, Shield, Headphones };

export default function AdvantagesSection() {
  return (
    <section className="bg-[#080C14] py-24 sm:py-32 border-y border-gray-800/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="Why QuantScape" title="Operational Advantages" description="Built on field experience, refined through execution." />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((adv) => {
            const Icon = iconMap[adv.icon] ?? Shield;
            return (
              <div key={adv.title} className="text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400"><Icon className="h-5 w-5" /></div>
                <h3 className="text-base font-semibold text-gray-100 mb-3">{adv.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{adv.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
