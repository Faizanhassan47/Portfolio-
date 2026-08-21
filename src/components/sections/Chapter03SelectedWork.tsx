"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";

export function Chapter03SelectedWork() {
  return (
    <section id="work" className="py-24 md:py-32 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="mb-24 md:mb-32">
          <div className="text-[10px] font-mono text-[#92928D] mb-6">03 / SELECTED WORK</div>
          <h2 className="text-[3rem] sm:text-[4.5rem] font-grotesk font-bold text-[#F1EFE8] tracking-tight">
            PROVING IT <br /> <span className="font-serif-italic font-normal text-[#92928D]">IN PRODUCTION.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-32 md:gap-48">
          {projects.map((project, index) => {
            // Alternate layouts for visual rhythm
            const isEven = index % 2 === 0;
            const layoutType = index % 3; // 0: standard, 1: reversed, 2: full width poster

            return (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8 }}
                className="group cursor-none"
              >
                <Link href={`/work/${project.slug}`} className="block">
                  {/* Layout Type 2: Full width typographic poster */}
                  {layoutType === 2 ? (
                    <div className="flex flex-col gap-8">
                      <div className="w-full aspect-[21/9] bg-[#111111] overflow-hidden relative border border-white/5 flex flex-col justify-center items-center text-center p-8">
                         <div className="absolute inset-0 bg-[#FF4D1C]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                         <span className="text-[10rem] font-grotesk font-bold text-white/5 absolute -top-10 -right-10 pointer-events-none select-none">{project.number}</span>
                         <h3 className="text-4xl md:text-6xl font-grotesk font-bold text-[#F1EFE8] z-10 group-hover:scale-105 transition-transform duration-700">{project.title}</h3>
                         <p className="font-serif-italic text-xl text-[#92928D] mt-4 z-10">{project.category}</p>
                      </div>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-8">
                        <div>
                          <div className="flex items-center gap-4 text-xs font-mono text-[#FF4D1C] mb-2">
                            <span>{project.number}</span>
                            <span>—</span>
                            <span>{project.year}</span>
                          </div>
                          <p className="text-xl text-[#F1EFE8] max-w-xl">{project.tagline}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 md:justify-end">
                          {project.technologies.slice(0, 3).map(tech => (
                            <span key={tech} className="px-3 py-1 text-xs border border-white/10 rounded-full text-[#92928D]">{tech}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Layout Type 0 & 1: Split grid (Standard or Reversed) */
                    <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}>
                      <div className={`md:col-span-7 lg:col-span-8 ${!isEven ? 'md:order-last' : ''}`}>
                        <div className="w-full aspect-[4/3] bg-[#111111] overflow-hidden relative border border-white/5 flex flex-col justify-center p-8 sm:p-12">
                          <div className="absolute inset-0 bg-[#FF4D1C]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <span className="text-[15rem] font-grotesk font-bold text-white/5 absolute -bottom-16 -left-10 pointer-events-none select-none">{project.number}</span>
                          <h3 className="text-4xl md:text-6xl font-grotesk font-bold text-[#F1EFE8] z-10 group-hover:scale-105 transition-transform duration-700">{project.title}</h3>
                        </div>
                      </div>
                      
                      <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-6">
                        <div className="flex items-center gap-4 text-xs font-mono text-[#FF4D1C]">
                          <span>{project.number}</span>
                          <span>—</span>
                          <span>{project.year}</span>
                        </div>
                        
                        <div>
                          <h4 className="text-2xl font-grotesk font-bold text-[#F1EFE8] mb-2">{project.category}</h4>
                          <p className="text-[#92928D] mb-4">{project.role}</p>
                          <p className="text-[#F1EFE8]">{project.tagline}</p>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-4">
                          {project.technologies.slice(0, 3).map(tech => (
                            <span key={tech} className="px-3 py-1 text-xs border border-white/10 rounded-full text-[#92928D]">{tech}</span>
                          ))}
                        </div>
                        
                        <div className="mt-4 text-sm font-bold text-[#FF4D1C] group-hover:translate-x-2 transition-transform">
                          VIEW CASE STUDY →
                        </div>
                      </div>
                    </div>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
