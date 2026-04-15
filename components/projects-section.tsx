import Link from "next/link";
import { MapPin } from "lucide-react";
import { projects } from "@/data/site-content";
import SectionHeading from "./section-heading";

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.capacity).slice(0, 4);
  return (
    <section className="bg-[#0A0E17] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="Track Record" title="Proven Across North America" description="Select deployments showcasing our range of capabilities, equipment expertise, and geographic reach." />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {featured.map((project) => (
            <div key={project.id} className="rounded-lg border border-gray-800/60 bg-gray-900/30 p-8 transition-all duration-300 hover:border-gray-700">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2 text-gray-300"><MapPin className="h-4 w-4 text-cyan-500" /><span className="font-semibold">{project.location}</span></div>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${project.status === "ongoing" ? "bg-cyan-500/10 text-cyan-400" : "bg-gray-800 text-gray-400"}`}>
                  {project.status === "ongoing" ? "Active" : "Completed"}
                </span>
              </div>
              <p className="text-sm text-gray-400 mb-5 leading-relaxed">{project.scope}</p>
              <div className="grid grid-cols-2 gap-4 border-t border-gray-800/40 pt-5">
                {project.capacity && (<div><div className="text-xs font-medium uppercase tracking-wider text-gray-600 mb-1">Capacity</div><div className="text-sm font-semibold text-gray-200 font-mono">{project.capacity}</div></div>)}
                <div><div className="text-xs font-medium uppercase tracking-wider text-gray-600 mb-1">Timeline</div><div className="text-sm text-gray-300 font-mono">{project.timeline}</div></div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.equipment.slice(0, 3).map((eq) => (<span key={eq} className="inline-flex items-center rounded bg-gray-800/60 px-2 py-1 text-xs text-gray-400 font-mono">{eq}</span>))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/projects" className="inline-flex items-center text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
            View all projects
            <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
