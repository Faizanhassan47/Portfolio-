"use client";

import { motion } from "framer-motion";

export function Chapter04DeveloperLab() {
  return (
    <section id="lab" className="py-24 md:py-32 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="mb-16">
          <div className="text-[10px] font-mono text-[#92928D] mb-6">04 / DEVELOPER LAB</div>
          <h2 className="text-[3rem] sm:text-[4.5rem] font-grotesk font-bold text-[#F1EFE8] tracking-tight">
            INSIDE MY <br /> <span className="text-[#FF4D1C]">DEVELOPER LAB.</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-[minmax(180px,auto)]">
          
          {/* 1. Personal Card (Spans 2 cols, 2 rows) */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 lg:col-span-2 row-span-2 bg-[#111111] border border-white/10 p-8 flex flex-col justify-between"
          >
            <div className="w-24 h-24 rounded-full bg-[#171717] border border-white/20 mb-6 flex items-center justify-center overflow-hidden">
              <span className="text-3xl font-grotesk text-[#92928D]">MF</span>
            </div>
            <div>
              <h3 className="text-2xl font-grotesk font-bold text-[#F1EFE8] mb-1">Muhammad Faizan</h3>
              <p className="text-[#FF4D1C] font-mono text-sm mb-4">Full-Stack & Mobile Developer</p>
              <div className="flex items-center gap-2 text-sm text-[#92928D]">
                <span className="w-2 h-2 rounded-full bg-[#FF4D1C] animate-pulse" />
                Pakistan / Available globally
              </div>
            </div>
          </motion.div>

          {/* 2. Philosophy Card (Spans 2 cols) */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 lg:col-span-4 bg-[#FF4D1C] p-8 flex items-center justify-center text-center"
          >
            <h3 className="text-2xl md:text-3xl font-serif-italic text-[#090909] leading-tight max-w-lg">
              &quot;Understand the problem before choosing the technology.&quot;
            </h3>
          </motion.div>

          {/* 3. Technology Card (Spans 2 cols) */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 lg:col-span-2 bg-[#111111] border border-white/10 p-8"
          >
            <h4 className="text-sm font-mono text-[#92928D] mb-6 uppercase">Verified Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Next.js', 'React Native', 'Expo', 'Node.js', 'Express', 'SQL Server', 'MongoDB', 'WordPress', 'PHP'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-[#171717] border border-white/5 rounded-full text-sm text-[#F1EFE8]">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 4. Current Focus Card (Spans 2 cols) */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 lg:col-span-2 bg-[#111111] border border-white/10 p-8"
          >
            <h4 className="text-sm font-mono text-[#92928D] mb-6 uppercase">Current Focus</h4>
            <ul className="space-y-3 text-[#F1EFE8]">
              <li className="flex items-start gap-3">
                <span className="text-[#FF4D1C] mt-1">→</span> Enterprise applications
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF4D1C] mt-1">→</span> React Native products
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF4D1C] mt-1">→</span> SAP-integrated dashboards
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF4D1C] mt-1">→</span> Warehouse automation
              </li>
            </ul>
          </motion.div>

          {/* 5. Experience Journey Card (Spans 3 cols) */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-4 lg:col-span-3 bg-[#111111] border border-white/10 p-8 flex flex-col justify-between"
          >
            <h4 className="text-sm font-mono text-[#92928D] mb-6 uppercase">Professional Journey</h4>
            <div className="space-y-6">
              <div className="border-l border-white/10 pl-4 relative">
                <div className="absolute w-2 h-2 rounded-full bg-[#FF4D1C] -left-[4.5px] top-1" />
                <p className="text-sm text-[#92928D] font-mono mb-1">2026 - Present</p>
                <p className="text-[#F1EFE8] font-bold">Lead Mobile & Systems Developer</p>
                <p className="text-sm text-[#92928D]">Building enterprise platforms and mobile apps.</p>
              </div>
              <div className="border-l border-white/10 pl-4 relative">
                <div className="absolute w-2 h-2 rounded-full bg-[#F1EFE8] -left-[4.5px] top-1" />
                <p className="text-sm text-[#92928D] font-mono mb-1">2024 - 2026</p>
                <p className="text-[#F1EFE8] font-bold">Full-Stack Engineer</p>
                <p className="text-sm text-[#92928D]">Developed logistics and operational dashboards.</p>
              </div>
            </div>
          </motion.div>

          {/* 6. Currently Building & Availability (Spans 3 cols) */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-4 lg:col-span-3 bg-[#171717] border border-white/10 p-8 flex flex-col justify-between"
          >
            <div>
              <h4 className="text-sm font-mono text-[#92928D] mb-4 uppercase">Currently Building</h4>
              <p className="text-[#F1EFE8] text-lg font-bold mb-2">Matrix Field Service v2</p>
              <p className="text-sm text-[#92928D] mb-8">Refining offline sync algorithms and background geolocation telemetry for enterprise field teams.</p>
            </div>
            
            <div className="p-4 bg-[#FF4D1C]/10 border border-[#FF4D1C]/20 rounded-lg">
              <p className="text-[#F1EFE8] text-sm">
                <span className="font-bold text-[#FF4D1C]">Availability:</span> Open for selected freelance and remote opportunities. Let&apos;s discuss your project requirements.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
