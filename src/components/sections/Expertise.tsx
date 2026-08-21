// @ts-nocheck
/* eslint-disable */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Terminal, CheckCircle, ArrowRight, Layers, Smartphone, BarChart3, Workflow, Globe, ShoppingBag } from "lucide-react";
import { services, Service } from "@/data/services";

export function Expertise() {
  const [activeService, setActiveService] = useState<string | null>("01");

  const toggleService = (num: string) => {
    setActiveService(activeService === num ? null : num);
  };

  const getServiceIcon = (num: string) => {
    switch (num) {
      case "01": return <Layers className="w-5 h-5 text-[#c7ff35]" />;
      case "02": return <Smartphone className="w-5 h-5 text-[#6c8cff]" />;
      case "03": return <BarChart3 className="w-5 h-5 text-[#c7ff35]" />;
      case "04": return <Workflow className="w-5 h-5 text-[#6c8cff]" />;
      case "05": return <Globe className="w-5 h-5 text-[#c7ff35]" />;
      case "06": return <ShoppingBag className="w-5 h-5 text-[#6c8cff]" />;
      default: return <Terminal className="w-5 h-5 text-[#c7ff35]" />;
    }
  };

  return (
    <section id="expertise" className="w-full py-32 bg-[#090909] border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-3">
              <Terminal className="w-4 h-4" />
              <span>03 // CAPABILITIES & SERVICES</span>
            </div>
            <h2 className="section-headline font-black uppercase text-[#f2f0ea] tracking-tight">
              WHAT I
              <br />
              <span className="text-[#969696]">ACTUALLY DO.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm font-mono text-[#969696] leading-relaxed">
            Full-cycle software engineering from database schema design and API services to fluid frontend user interfaces, mobile apps, and custom eCommerce.
          </p>
        </div>

        {/* 6 Expandable Service Rows */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {services.map((service) => {
            const isOpen = activeService === service.number;

            return (
              <div
                key={service.number}
                className={`transition-colors duration-300 ${isOpen ? "bg-[#121212]" : "hover:bg-[#0e0e0e]"}`}
              >
                {/* Clickable Row Header */}
                <button
                  onClick={() => toggleService(service.number)}
                  className="w-full py-8 px-4 sm:px-8 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7ff35]"
                  aria-expanded={isOpen}
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-4 sm:gap-8 flex-1 pr-4">
                    <span className="text-xs sm:text-sm font-mono text-[#969696] tracking-wider w-8">
                      {service.number}
                    </span>

                    <div className="flex items-center gap-3">
                      {getServiceIcon(service.number)}
                      <h3 className="text-xl sm:text-3xl font-bold uppercase tracking-tight text-[#f2f0ea]">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden md:inline-block text-xs font-mono text-[#969696]">
                      {service.systemType}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#f2f0ea]">
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#c7ff35]" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Expandable Content Drawer */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-8 pb-10 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-white/5">
                        {/* Description & Tagline */}
                        <div className="lg:col-span-6 space-y-4">
                          <p className="text-sm sm:text-base font-bold text-[#c7ff35] font-mono">
                            // {service.tagline}
                          </p>
                          <p className="text-sm sm:text-base text-[#969696] leading-relaxed font-sans">
                            {service.description}
                          </p>

                          <div className="pt-2">
                            <span className="text-xs font-mono text-[#969696] uppercase tracking-wider block mb-2">
                              Core Technology Stack:
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {service.technologies.map((t) => (
                                <span
                                  key={t}
                                  className="px-2.5 py-1 rounded text-xs font-mono bg-white/5 border border-white/10 text-[#f2f0ea]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Deliverables List */}
                        <div className="lg:col-span-6 space-y-3 bg-[#171717]/60 p-6 rounded-xl border border-white/5">
                          <span className="text-xs font-mono text-[#c7ff35] uppercase tracking-wider block">
                            Key Deliverables & Capabilities:
                          </span>
                          <ul className="space-y-2.5">
                            {service.deliverables.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#d4d4d4] font-mono">
                                <CheckCircle className="w-4 h-4 text-[#c7ff35] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="pt-3 border-t border-white/10 flex justify-end">
                            <a
                              href="#contact"
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#c7ff35] hover:underline font-bold"
                            >
                              <span>Request consultation for this service</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


