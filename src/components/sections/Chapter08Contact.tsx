"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/experience";

export function Chapter08Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 bg-[#090909] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 flex flex-col items-center text-center">
        <div className="text-[10px] font-mono text-[#92928D] mb-12">08 / CONTACT</div>
        
        <h2 className="text-[3.5rem] sm:text-[5rem] md:text-[7rem] leading-[0.9] font-grotesk font-bold text-[#F1EFE8] tracking-tighter mb-12">
          HAVE SOMETHING <br />
          <span className="font-serif-italic font-normal text-[#FF4D1C]">INTERESTING</span> <br />
          TO BUILD?
        </h2>

        <p className="text-xl md:text-2xl text-[#92928D] font-sans max-w-2xl mx-auto mb-20 leading-relaxed">
          Tell me about the problem, the product or even the unfinished idea. We can start from there. No sales script—just tell me what you want to build.
        </p>

        <a 
          href={`mailto:${personalInfo.email}`}
          className="group inline-block"
        >
          <div className="text-3xl md:text-5xl font-grotesk font-bold text-[#F1EFE8] border-b-2 border-[#FF4D1C] pb-2 group-hover:text-[#FF4D1C] transition-colors duration-500">
            START A CONVERSATION
          </div>
        </a>

        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-left w-full max-w-4xl border-t border-white/10 pt-16">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-[#92928D] uppercase">Direct Mail</span>
            <a href={`mailto:${personalInfo.email}`} className="text-[#F1EFE8] font-sans hover:text-[#FF4D1C] transition-colors">{personalInfo.email}</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-[#92928D] uppercase">Socials</span>
            <div className="flex flex-col gap-1">
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-[#F1EFE8] font-sans hover:text-[#FF4D1C] transition-colors">LinkedIn</a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-[#F1EFE8] font-sans hover:text-[#FF4D1C] transition-colors">GitHub</a>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-[#92928D] uppercase">Location</span>
            <span className="text-[#F1EFE8] font-sans">Pakistan / Remote</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-[#92928D] uppercase">Availability</span>
            <span className="text-[#F1EFE8] font-sans flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF4D1C] animate-pulse" />
              Open for work
            </span>
          </div>
        </div>
      </div>
      
      {/* Cinematic subtle background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-[#FF4D1C] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
