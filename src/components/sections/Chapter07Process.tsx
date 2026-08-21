"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Chapter07Process() {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const stages = [
    { text: "UNDERSTAND THE PROBLEM", desc: "Before writing code, we define what actually needs to be solved.", progress: [0, 0.2] },
    { text: "SHAPE THE SYSTEM", desc: "Designing the architecture, choosing the stack, and planning the data flow.", progress: [0.2, 0.4] },
    { text: "BUILD THE PRODUCT", desc: "Writing clean, maintainable code with a focus on performance and usability.", progress: [0.4, 0.6] },
    { text: "TEST THE EXPERIENCE", desc: "Rigorous testing to ensure everything works correctly under real conditions.", progress: [0.6, 0.8] },
    { text: "IMPROVE THE RESULT", desc: "Refining based on feedback and scaling the system for future needs.", progress: [0.8, 1.0] },
  ];

  return (
    <section ref={containerRef} id="process" className="py-32 md:py-48 bg-[#111111] relative min-h-[200vh]">
      <div className="sticky top-1/2 -translate-y-1/2 max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-[10px] font-mono text-[#92928D] mb-12">07 / PROCESS</div>
        
        <div className="flex flex-col gap-6 md:gap-8">
          {stages.map((stage, idx) => {
            // Calculate opacity based on scroll position matching the stage's progress range
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(scrollYProgress, stage.progress, [0.2, 1]);
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const color = useTransform(scrollYProgress, stage.progress, ["#333333", "#FF4D1C"]);

            return (
              <div key={idx} className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12">
                <motion.div 
                  style={{ opacity, color }}
                  className="text-[2.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[0.9] font-grotesk font-bold tracking-tight whitespace-nowrap"
                >
                  {stage.text} {idx < stages.length - 1 && <span className="text-[#333333] hidden md:inline-block">→</span>}
                </motion.div>
                
                <motion.div 
                  style={{ opacity }}
                  className="md:hidden"
                >
                  <p className="text-[#92928D] font-sans">{stage.desc}</p>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Desktop descriptions below the scrolling sentence */}
        <div className="hidden md:block mt-16 h-24">
           {stages.map((stage, idx) => {
             // eslint-disable-next-line react-hooks/rules-of-hooks
             const opacity = useTransform(
               scrollYProgress, 
               [stage.progress[0], (stage.progress[0] + stage.progress[1]) / 2, stage.progress[1]], 
               [0, 1, 0]
             );
             return (
               <motion.div key={idx} style={{ opacity }} className="absolute">
                 <p className="text-xl text-[#F1EFE8] font-sans max-w-2xl">{stage.desc}</p>
               </motion.div>
             )
           })}
        </div>

      </div>
    </section>
  );
}
