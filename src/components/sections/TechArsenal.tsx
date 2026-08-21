// @ts-nocheck
/* eslint-disable */
"use client";

import { useState } from "react";
import { Terminal, Code, Cpu } from "lucide-react";
import { techCategories } from "@/data/technologies";

export function TechArsenal() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const categories = ["ALL", ...techCategories.map((c) => c.name)];

  const displayedCategories =
    selectedCategory === "ALL"
      ? techCategories
      : techCategories.filter((c) => c.name === selectedCategory);

  return (
    <section id="tech" className="w-full py-32 bg-[#080808] border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-3">
              <Terminal className="w-4 h-4" />
              <span>04 // SYSTEM TOOLING & INVENTORY</span>
            </div>
            <h2 className="section-headline font-black uppercase text-[#f2f0ea] tracking-tight">
              TECHNOLOGY
              <br />
              <span className="text-[#969696]">ARSENAL.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm font-mono text-[#969696] leading-relaxed">
            Curated engineering tools, frameworks, and databases utilized in production environments for enterprise and consumer systems.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all ${
                selectedCategory === cat
                  ? "bg-[#c7ff35] text-[#080808] font-bold shadow-[0_0_15px_rgba(199,255,53,0.25)]"
                  : "bg-white/5 border border-white/10 text-[#969696] hover:text-[#f2f0ea] hover:border-white/20"
              }`}
              data-cursor="pointer"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCategories.map((category) => (
            <div
              key={category.codeName}
              className="rounded-xl bg-[#0f0f0f] border border-white/10 p-6 flex flex-col justify-between hover:border-[#c7ff35]/30 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4 text-xs font-mono">
                  <span className="text-[#c7ff35]">{category.codeName}</span>
                  <span className="text-[#969696]">{category.skills.length} TECHNOLOGIES</span>
                </div>

                <h3 className="text-xl font-bold uppercase text-[#f2f0ea] mb-2 font-sans group-hover:text-[#c7ff35] transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-[#969696] leading-relaxed mb-6 font-mono">
                  {category.description}
                </p>
              </div>

              {/* Skills List */}
              <div className="space-y-2.5 pt-4 border-t border-white/5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-2.5 rounded-lg bg-[#141414] border border-white/5 hover:border-white/15 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#f2f0ea]">{skill.name}</span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded uppercase font-semibold ${
                          skill.level === "Core"
                            ? "bg-[#c7ff35]/10 text-[#c7ff35] border border-[#c7ff35]/20"
                            : skill.level === "Advanced"
                            ? "bg-[#6c8cff]/10 text-[#6c8cff] border border-[#6c8cff]/20"
                            : "bg-white/5 text-[#969696]"
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#888888] font-mono mt-1 block leading-tight">
                      {skill.useCase}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


