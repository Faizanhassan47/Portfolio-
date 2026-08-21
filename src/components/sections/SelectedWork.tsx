// @ts-nocheck
/* eslint-disable */
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal, CheckCircle2, Layers, Cpu, Server, Smartphone, BarChart3, Database } from "lucide-react";
import { projects, Project } from "@/data/projects";

export function SelectedWork() {
  return (
    <section id="work" className="w-full py-32 px-6 sm:px-8 max-w-7xl mx-auto font-sans">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-20 gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-3">
            <Terminal className="w-4 h-4" />
            <span>01 // FEATURED SYSTEMS & PRODUCTS</span>
          </div>
          <h2 className="section-headline font-black uppercase text-[#f2f0ea] tracking-tight">
            SELECTED
            <br />
            <span className="text-[#969696]">WORK.</span>
          </h2>
        </div>

        <div className="max-w-md">
          <p className="text-sm font-mono text-[#969696] leading-relaxed">
            Enterprise platforms, mobile applications, SAP ERP integrations, and business automation workflows engineered for performance and real business operations.
          </p>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-24">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="group relative rounded-2xl border border-white/10 bg-[#0e0e0e] hover:border-[#c7ff35]/40 transition-all duration-500 overflow-hidden shadow-2xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-12 items-stretch">
        {/* Left Side: Metadata & Story */}
        <div className={`lg:col-span-6 flex flex-col justify-between space-y-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
          {/* Header row */}
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-[#969696] border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-[#c7ff35]/10 text-[#c7ff35] font-bold border border-[#c7ff35]/20">
                  {project.number}_PROJECT
                </span>
                <span>{project.year}</span>
              </div>
              <span className="uppercase tracking-wider text-[#d4d4d4] font-medium">{project.role}</span>
            </div>

            <span className="text-xs font-mono text-[#6c8cff] uppercase tracking-wider block mb-2">
              {project.category}
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#f2f0ea] uppercase tracking-tight group-hover:text-[#c7ff35] transition-colors">
              <Link href={`/work/${project.slug}`} data-cursor="view" data-cursor-text="OPEN">
                {project.title}
              </Link>
            </h3>

            <p className="mt-4 text-sm sm:text-base text-[#969696] leading-relaxed font-sans">
              {project.description}
            </p>
          </div>

          {/* Highlight Badge */}
          <div className="p-4 rounded-xl bg-[#141414] border border-white/5 flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-[#c7ff35] shrink-0 mt-0.5" />
            <p className="text-xs font-mono text-[#d8d8d8] leading-relaxed">
              <span className="text-[#c7ff35] font-semibold">Highlight:</span> {project.highlight}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {project.metrics.map((metric, i) => (
              <div key={i} className="p-2.5 rounded-lg bg-[#141414]/60 border border-white/5">
                <span className="text-[10px] font-mono text-[#969696] block truncate">{metric.label}</span>
                <span className="text-xs font-mono font-bold text-[#f2f0ea] truncate block">{metric.value}</span>
              </div>
            ))}
          </div>

          {/* Tech stack tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded text-[11px] font-mono bg-white/5 border border-white/10 text-[#d4d4d4]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-2 py-1 rounded text-[11px] font-mono bg-white/5 text-[#969696]">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>

          {/* Action Link */}
          <div className="pt-4 border-t border-white/10">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-[#c7ff35] group/link hover:underline"
              data-cursor="view"
              data-cursor-text="EXPLORE"
            >
              <span>View Case Study</span>
              <div className="w-8 h-8 rounded-full bg-[#c7ff35]/10 border border-[#c7ff35]/30 flex items-center justify-center group-hover/link:bg-[#c7ff35] group-hover/link:text-[#080808] transition-all">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </div>
            </Link>
          </div>
        </div>

        {/* Right Side: Interactive Visual Art Direction Preview */}
        <div className={`lg:col-span-6 flex flex-col justify-center ${isEven ? "lg:order-2" : "lg:order-1"}`}>
          <Link
            href={`/work/${project.slug}`}
            className="w-full h-full min-h-[320px] rounded-xl bg-[#141414] border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden group/visual transition-all duration-300 hover:border-white/30"
            data-cursor="view"
            data-cursor-text="CASE STUDY"
          >
            {/* Visual Header */}
            <div className="flex items-center justify-between text-xs font-mono text-[#969696] border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#c7ff35]" />
                <span className="text-[#f2f0ea]">SYSTEM_PREVIEW // {project.id.toUpperCase()}</span>
              </div>
              <span className="text-[10px] text-[#969696]">ACTIVE ARCHITECTURE</span>
            </div>

            {/* Custom Diagram/UI Representation based on project type */}
            <div className="my-6 space-y-4">
              {/* Architecture Layer representation */}
              <div className="space-y-2 font-mono text-xs">
                <div className="p-3 rounded-lg bg-[#1a1a1a] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#d8d8d8]">
                    <Layers className="w-4 h-4 text-[#c7ff35]" />
                    <span>Frontend Interface</span>
                  </div>
                  <span className="text-[11px] text-[#969696]">{project.architecture.frontend.slice(0, 2).join(", ")}</span>
                </div>

                <div className="p-3 rounded-lg bg-[#1a1a1a] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#d8d8d8]">
                    <Server className="w-4 h-4 text-[#6c8cff]" />
                    <span>API & Logic Layer</span>
                  </div>
                  <span className="text-[11px] text-[#969696]">{project.architecture.backend.slice(0, 2).join(", ")}</span>
                </div>

                <div className="p-3 rounded-lg bg-[#1a1a1a] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#d8d8d8]">
                    <Database className="w-4 h-4 text-[#c7ff35]" />
                    <span>Database & ERP Core</span>
                  </div>
                  <span className="text-[11px] text-[#969696]">{project.architecture.database.slice(0, 2).join(", ")}</span>
                </div>
              </div>
            </div>

            {/* Visual Footer */}
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-[#969696] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#c7ff35]" />
                open_case_study()
              </span>
              <span className="text-[#c7ff35] group-hover/visual:underline font-bold">
                EXPLORE ARCHITECTURE →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}


