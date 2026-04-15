import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { projects } from "@/data/site-content";
import SectionHeading from "@/components/section-heading";
import ContactCta from "@/components/contact-cta";

export const metadata: Metadata = { title: "Projects", description: "QuantScape project portfolio across North America." };

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-[#0A0E17] pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Project Portfolio" title="Deployed Across North America" description="A selection of engagements demonstrating our operational range — from 10 MW hydro-cooling O&M to 205 MW technical support." align="left" />
        </div>
      </section>
      <section className="bg-[#0A0E17] pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.id} className="rounded-lg border border-gray-800/60 bg-gray-900/30 p-7 transition-all duration-300 hover:border-gray-700 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-200"><MapPin className="h-4 w-4 text-cyan-500" /><span className="font-semibold text-sm">{project.location}</span></div>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${project.status === "ongoing" ? "bg-cyan-500/10 text-cyan-400" : "bg-gray-800 text-gray-400"}`}>{project.status === "ongoing" ? "Active" : "Completed"}</span>
                </div>
                <p className="text-sm text-gray-400 mb-5 leading-relaxed flex-1">{project.scope}</p>
                <div className="grid grid-cols-2 gap-3 border-t border-gray-800/40 pt-5 mb-5">
                  {project.capacity && (<div><div className="text-[10px] font-medium uppercase tracking-wider text-gray-600 mb-1">Capacity</div><div className="text-sm font-semibold text-gray-200 font-mono">{project.capacity}</div></div>)}
                  <div><div className="text-[10px] font-medium uppercase tracking-wider text-gray-600 mb-1">Timeline</div><div className="text-sm text-gray-300 font-mono">{project.timeline}</div></div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.equipment.map((eq) => (<span key={eq} className="inline-flex items-center rounded bg-gray-800/60 px-2 py-0.5 text-[11px] text-gray-500 font-mono">{eq}</span>))}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.services.map((svc) => (<span key={svc} className="inline-flex items-center rounded bg-cyan-500/5 px-2 py-0.5 text-[11px] text-cyan-500/80 font-mono">{svc}</span>))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
