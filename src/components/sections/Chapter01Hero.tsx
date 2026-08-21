"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/experience";

export function Chapter01Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 sm:px-8 bg-[#090909] overflow-hidden">
      <div className="max-w-7xl mx-auto w-full pt-20">
        {/* Small label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs font-mono tracking-widest text-[#92928D] uppercase mb-8"
        >
          Muhammad Faizan — Portfolio &apos;26
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[4rem] sm:text-[6rem] md:text-[7rem] lg:text-[8rem] leading-[0.9] font-grotesk font-bold text-[#F1EFE8] tracking-tighter"
        >
          I BUILD <br />
          DIGITAL PRODUCTS <br />
          THAT MAKE WORK <br />
          <span className="font-serif-italic font-normal text-[#FF4D1C]">FEEL SIMPLE.</span>
        </motion.h1>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          {/* Supporting copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="md:col-span-6 lg:col-span-5"
          >
            <p className="text-lg text-[#92928D] leading-relaxed">
              I&apos;m Muhammad Faizan, a full-stack and mobile developer building web platforms, React Native applications and enterprise systems for real business operations.
            </p>
          </motion.div>

          {/* Supporting information & links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="md:col-span-6 lg:col-span-7 flex flex-col md:flex-row md:justify-end gap-8 md:gap-16"
          >
            <div className="flex flex-col gap-1 text-sm font-sans text-[#92928D]">
              <span>Based in Pakistan</span>
              <span>Working worldwide</span>
              <span className="text-[#FF4D1C]">Available for selected projects</span>
            </div>
            
            <div className="flex gap-6 text-sm font-sans underline underline-offset-4 text-[#F1EFE8]">
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#FF4D1C] transition-colors">LinkedIn</a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-[#FF4D1C] transition-colors">GitHub</a>
              <a href="#contact" className="hover:text-[#FF4D1C] transition-colors">Contact</a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-6 sm:left-8 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] font-mono tracking-widest text-[#92928D] uppercase rotate-90 origin-left translate-x-3 mb-10">
          Scroll
        </span>
        <ArrowDown className="w-4 h-4 text-[#92928D] animate-bounce" />
      </motion.div>
    </section>
  );
}
