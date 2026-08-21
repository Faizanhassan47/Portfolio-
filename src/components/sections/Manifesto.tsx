// @ts-nocheck
/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import { Terminal, ShieldCheck, Cpu, Sparkles } from "lucide-react";
import { personalInfo } from "@/data/experience";

const marqueeItems = [
  "FULL-STACK DEVELOPMENT",
  "MOBILE APPLICATIONS",
  "ENTERPRISE SYSTEMS",
  "WAREHOUSE AUTOMATION",
  "CUSTOM WORDPRESS & PLUGINS",
  "SHOPIFY & ECOMMERCE",
  "REST APIS & BACKENDS",
  "BUSINESS INTELLIGENCE DASHBOARDS"
];

export function Manifesto() {
  return (
    <section id="manifesto" className="w-full py-24 bg-[#0a0a0a] border-y border-white/10 relative overflow-hidden font-sans">
      {/* Infinite Horizontal Marquee */}
      <div className="w-full border-b border-white/10 pb-8 overflow-hidden">
        <div className="animate-marquee-left flex items-center space-x-8 text-sm md:text-base font-mono uppercase tracking-[0.25em] text-[#969696]">
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <div key={idx} className="flex items-center space-x-8 whitespace-nowrap">
              <span className="hover:text-[#c7ff35] transition-colors">{item}</span>
              <span className="text-[#c7ff35] text-xs">◆</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-20">
        {/* Top Tag */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-6">
          <Terminal className="w-4 h-4" />
          <span>02 // PHILOSOPHY & MANIFESTO</span>
        </div>

        {/* Big Editorial Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="section-headline font-black uppercase text-[#f2f0ea] tracking-tight">
              CODE WITH PURPOSE.
              <br />
              <span className="text-[#969696]">SYSTEMS WITH IMPACT.</span>
            </h2>

            <h3 className="text-xl sm:text-2xl font-bold text-[#c7ff35] font-mono">
              // {personalInfo.manifesto.subheading}
            </h3>

            <p className="text-base sm:text-lg text-[#d4d4d4] leading-relaxed font-sans">
              {personalInfo.manifesto.paragraph}
            </p>

            <p className="text-sm sm:text-base text-[#969696] leading-relaxed font-sans">
              Good software is not defined only by its technology stack. It is defined by how reliably it works, how naturally people can use it, and how effectively it solves the real-world operational problem it was built for.
            </p>
          </div>

          {/* 3 Core Principles */}
          <div className="lg:col-span-5 space-y-4">
            {personalInfo.manifesto.principles.map((principle, index) => (
              <motion.div
                key={principle.number}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="p-6 rounded-xl bg-[#121212] border border-white/10 hover:border-[#c7ff35]/40 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#969696] mb-2">
                  <span className="text-[#c7ff35] font-bold">PRINCIPLE {principle.number}</span>
                  {index === 0 && <Cpu className="w-4 h-4 text-[#c7ff35]" />}
                  {index === 1 && <ShieldCheck className="w-4 h-4 text-[#6c8cff]" />}
                  {index === 2 && <Sparkles className="w-4 h-4 text-[#c7ff35]" />}
                </div>
                <h4 className="text-lg font-bold text-[#f2f0ea] font-sans group-hover:text-[#c7ff35] transition-colors">
                  {principle.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-[#969696] leading-relaxed font-sans">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


