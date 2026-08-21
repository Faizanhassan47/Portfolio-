"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Chapter02Manifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  const opacity = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);
  const y = useTransform(scrollYProgress, [0.2, 0.8], [50, 0]);

  return (
    <section 
      ref={containerRef}
      id="manifesto"
      className="py-32 md:py-48 px-6 sm:px-8 bg-[#090909]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div style={{ opacity, y }} className="max-w-5xl mx-auto">
          {/* Chapter Label */}
          <div className="text-[10px] font-mono text-[#92928D] mb-12">02 / MANIFESTO</div>
          
          <h2 className="text-[3rem] sm:text-[4.5rem] md:text-[6rem] leading-[0.95] font-grotesk font-bold text-[#F1EFE8] tracking-tight mb-12">
            COMPLEX BEHIND <br />
            THE SCENES. <br />
            <span className="text-[#FF4D1C]">SIMPLE WHERE <br /> IT MATTERS.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-4 lg:col-span-6" />
            <div className="md:col-span-8 lg:col-span-6">
              <p className="text-xl md:text-2xl text-[#92928D] leading-relaxed font-sans">
                I enjoy working on products where the problem is more important than the technology. Sometimes that means building a mobile application, sometimes an enterprise dashboard, and sometimes connecting several complicated systems behind one simple interface.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
