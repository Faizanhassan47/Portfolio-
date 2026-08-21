// @ts-nocheck
/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import { Terminal, Search, Layout, Code2, Rocket, ArrowRight } from "lucide-react";

const processStages = [
  {
    number: "01",
    phase: "01_DISCOVER",
    title: "Discover & Deconstruct",
    tagline: "Understand the business, users, data and operational problem.",
    description:
      "Every serious project begins with understanding the core operational bottleneck. I examine the business workflow, legacy data structures, user roles, and integration requirements before writing a single line of code.",
    deliverables: [
      "Operational bottleneck mapping",
      "API & Database schema specification",
      "Permission & security requirement audit",
      "Technical feasibility assessment"
    ],
    icon: Search
  },
  {
    number: "02",
    phase: "02_DESIGN",
    title: "Design System & Architecture",
    tagline: "Define the experience, workflow and system architecture.",
    description:
      "Translating requirements into clean component systems and resilient backend pipelines. I structure database entities, endpoint contracts, state management strategies, and intuitive user interface flows.",
    deliverables: [
      "Modular design tokens & UI components",
      "Relational database schemas & indices",
      "RESTful API route contracts",
      "State management & sync flowcharts"
    ],
    icon: Layout
  },
  {
    number: "03",
    phase: "03_BUILD",
    title: "Build & Integrate",
    tagline: "Develop the frontend, APIs, database logic and required integrations.",
    description:
      "Executing end-to-end full-stack development with rigorous standards. Building responsive React/Next.js interfaces, robust Node.js middleware, optimized SQL stored procedures, and ERP connectors (SAP B1).",
    deliverables: [
      "Strictly typed React/Next.js applications",
      "Secure Node.js / Express backend endpoints",
      "SAP B1 Service Layer integrations",
      "Offline-first mobile SQLite sync queues"
    ],
    icon: Code2
  },
  {
    number: "04",
    phase: "04_IMPROVE",
    title: "Test, Secure & Refine",
    tagline: "Test, optimize, secure and continuously refine the product.",
    description:
      "Ensuring software survives production workloads. Performing load profiling, vulnerability audits, edge-case validation, automated logging configuration, and ongoing performance optimization.",
    deliverables: [
      "Sub-second page load & query tuning",
      "Role-based security & input sanitization",
      "Production deployment & CI/CD automation",
      "Comprehensive telemetry & error logging"
    ],
    icon: Rocket
  }
];

export function Process() {
  return (
    <section id="process" className="w-full py-32 bg-[#0a0a0a] border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-20 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-3">
              <Terminal className="w-4 h-4" />
              <span>05 // METHODOLOGY & EXECUTION</span>
            </div>
            <h2 className="section-headline font-black uppercase text-[#f2f0ea] tracking-tight">
              FROM COMPLEX IDEA
              <br />
              <span className="text-[#969696]">TO WORKING PRODUCT.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm font-mono text-[#969696] leading-relaxed">
            A battle-tested 4-stage engineering lifecycle designed for speed, stability, and zero operational surprise at launch.
          </p>
        </div>

        {/* 4-Stage Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processStages.map((stage, index) => {
            const Icon = stage.icon;

            return (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl bg-[#111111] border border-white/10 p-6 flex flex-col justify-between hover:border-[#c7ff35]/40 transition-all duration-300 group"
              >
                <div>
                  {/* Top Phase Header */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                    <span className="text-xs font-mono text-[#c7ff35] font-bold">
                      STAGE_{stage.number}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#969696] group-hover:text-[#c7ff35] group-hover:border-[#c7ff35]/40 transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold uppercase text-[#f2f0ea] font-sans group-hover:text-[#c7ff35] transition-colors mb-2">
                    {stage.title}
                  </h3>

                  <p className="text-xs font-mono text-[#c7ff35] mb-3">
                    // {stage.tagline}
                  </p>

                  <p className="text-xs text-[#969696] leading-relaxed font-sans mb-6">
                    {stage.description}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="pt-4 border-t border-white/5 space-y-2">
                  <span className="text-[10px] font-mono text-[#888888] uppercase tracking-wider block">
                    Key Outputs:
                  </span>
                  <ul className="space-y-1.5 text-[11px] font-mono text-[#d4d4d4]">
                    {stage.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="text-[#c7ff35]">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


