// @ts-nocheck
/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import { ArrowDown, Terminal, Sparkles } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/ui/Icons";
import { personalInfo } from "@/data/experience";
import { MagneticButton } from "../ui/MagneticButton";

const floatingChips = [
  "React Native & Expo (SDK 54–56)",
  "React.js & Next.js",
  "Node.js & Express.js",
  "MongoDB & MySQL",
  "TanStack Query & Zustand",
  "WordPress & WooCommerce",
  "Socket.IO & GPS Telemetry"
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-6 sm:px-8 max-w-7xl mx-auto font-sans overflow-hidden">
      {/* Background Subtle Gradient & Grid */}
      <div className="absolute inset-0 technical-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#c7ff35]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#969696] tracking-widest uppercase z-10"
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#c7ff35]" />
          <span>MUHAMMAD FAIZAN — FULL-STACK & MOBILE DEVELOPER</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[#f2f0ea]">ISLAMABAD, PAKISTAN</span>
          <span className="text-white/20">//</span>
          <span className="text-[#c7ff35]">WORKING WORLDWIDE</span>
        </div>
      </motion.div>

      {/* Center Cinematic Main Headline */}
      <div className="my-auto py-12 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-4"
        >
          {/* Main Statement */}
          <h1 className="hero-headline font-black text-[#f2f0ea] uppercase tracking-tighter">
            I BUILD DIGITAL
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f2f0ea] via-[#ffffff] to-[#969696]">
              PRODUCTS
            </span>{" "}
            THAT
            <br />
            <span className="text-[#c7ff35] inline-flex items-baseline">
              MOVE BUSINESSES
            </span>
            <br />
            FORWARD<span className="terminal-cursor !w-3 md:!w-6 !h-8 md:!h-16" />
          </h1>
        </motion.div>

        {/* Supporting Paragraph & Developer Code Detail */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Text Explanation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-lg sm:text-xl md:text-2xl text-[#d4d4d4] font-normal leading-relaxed">
              Innovative Mobile & Web Application Developer specializing in React Native, Expo, Full-Stack JavaScript (Node.js, Express, MongoDB), and modern WordPress solutions.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton as="a" href="#work">
                <span className="px-6 py-3 rounded-full bg-[#c7ff35] text-[#080808] font-bold text-sm hover:bg-[#b4ea2c] transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(199,255,53,0.3)]">
                  <span>Explore Selected Work</span>
                  <ArrowDown className="w-4 h-4" />
                </span>
              </MagneticButton>

              <MagneticButton as="a" href="#contact">
                <span className="px-6 py-3 rounded-full bg-white/5 border border-white/15 text-[#f2f0ea] hover:border-[#c7ff35] hover:text-[#c7ff35] font-mono text-xs transition-all flex items-center gap-2">
                  <span>start_conversation()</span>
                </span>
              </MagneticButton>

              <div className="flex items-center gap-3 pl-2">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#969696] hover:text-[#c7ff35] hover:border-[#c7ff35] transition-colors"
                  aria-label="Muhammad Faizan LinkedIn"
                  data-cursor="pointer"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#969696] hover:text-[#c7ff35] hover:border-[#c7ff35] transition-colors"
                  aria-label="GitHub Profile"
                  data-cursor="pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Developer Code Card (subtle IDE detail) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-5 font-mono text-xs shadow-2xl relative backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3 text-[11px] text-[#969696]">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#c7ff35]" />
                  <span>faizan.config.ts</span>
                </div>
                <span className="text-[10px] text-[#c7ff35] bg-[#c7ff35]/10 px-2 py-0.5 rounded border border-[#c7ff35]/20">
                  LIVE STATUS
                </span>
              </div>

              <div className="space-y-1 text-[#d8d8d8] leading-relaxed">
                <p>
                  <span className="text-[#c7ff35]">const</span>{" "}
                  <span className="text-[#6c8cff]">developer</span> = {"{"}
                </p>
                <p className="pl-4">
                  <span className="text-[#969696]">name:</span>{" "}
                  <span className="text-[#f1fa8c]">&quot;Muhammad Faizan&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#969696]">role:</span>{" "}
                  <span className="text-[#f1fa8c]">&quot;Full-Stack & Mobile Developer&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#969696]">focus:</span> [
                  <span className="text-[#f1fa8c]">&quot;React Native&quot;</span>,{" "}
                  <span className="text-[#f1fa8c]">&quot;Node.js/Express&quot;</span>,{" "}
                  <span className="text-[#f1fa8c]">&quot;Enterprise Systems&quot;</span>],
                </p>
                <p className="pl-4">
                  <span className="text-[#969696]">email:</span>{" "}
                  <span className="text-[#f1fa8c]">&quot;faizanhassan47@gmail.com&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#969696]">location:</span>{" "}
                  <span className="text-[#f1fa8c]">&quot;Islamabad, Pakistan&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#969696]">available:</span>{" "}
                  <span className="text-[#c7ff35]">true</span>
                </p>
                <p>{"};"}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-[#969696]">
                <span className="flex items-center gap-1.5 text-[#c7ff35]">
                  <Sparkles className="w-3 h-3" />
                  <span>BS-CS Graduate & Ready for Production</span>
                </span>
                <span>Expo SDK 56 / React 19</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Technology Chips Ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="z-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2"
      >
        <span className="text-xs font-mono text-[#969696] mr-2">// CORE STACK:</span>
        {floatingChips.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-[#d4d4d4] hover:border-[#c7ff35] hover:text-[#c7ff35] transition-colors"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </section>
  );
}


