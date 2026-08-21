"use client";

import { motion } from "framer-motion";

export function Chapter05About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 items-start">
          
          <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-8">
            <div className="text-[10px] font-mono text-[#92928D]">05 / ABOUT</div>
            
            {/* Portrait placeholder */}
            <div className="w-full aspect-[3/4] bg-[#111111] border border-white/10 flex items-center justify-center p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
              <div className="text-center">
                 <span className="font-serif-italic text-2xl text-[#92928D] block mb-2">Faizan</span>
                 <span className="font-grotesk font-bold text-6xl text-[#171717]">MF.</span>
              </div>
            </div>
            
            <div className="pt-8 border-t border-white/10">
              <a href="#" className="inline-flex items-center gap-2 text-sm font-bold font-mono text-[#F1EFE8] hover:text-[#FF4D1C] transition-colors">
                DOWNLOAD RÉSUMÉ 
                <span className="text-[#FF4D1C]">↓</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
            <h2 className="text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] leading-[1.1] font-grotesk font-bold text-[#F1EFE8] tracking-tight mb-12">
              A DEVELOPER WHO <br /> LIKES THE <br />
              <span className="font-serif-italic font-normal text-[#FF4D1C]">DIFFICULT PARTS.</span>
            </h2>

            <div className="flex flex-col gap-8 text-lg text-[#92928D] leading-relaxed max-w-2xl font-sans">
              <p>
                I'm Muhammad Faizan, a full-stack developer based in Pakistan. I build web applications, mobile products and enterprise systems using React, React Native, Node.js and modern database technologies.
              </p>
              <p>
                I'm especially interested in projects involving real operational challenges—permissions, reporting, offline workflows, system integrations and complicated business processes.
              </p>
              <p>
                I care about reliable code, understandable interfaces and products that continue improving after the first version is shipped. Built with curiosity, code and a lot of problem-solving.
              </p>
            </div>
            
            {/* Small professional timeline / stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-grotesk font-bold text-[#F1EFE8] mb-2">04+</div>
                <div className="text-xs font-mono text-[#92928D] uppercase">Years Coding</div>
              </div>
              <div>
                <div className="text-4xl font-grotesk font-bold text-[#F1EFE8] mb-2">20+</div>
                <div className="text-xs font-mono text-[#92928D] uppercase">Projects Delivered</div>
              </div>
              <div>
                <div className="text-4xl font-grotesk font-bold text-[#F1EFE8] mb-2">100%</div>
                <div className="text-xs font-mono text-[#92928D] uppercase">Focus on Problem-Solving</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
