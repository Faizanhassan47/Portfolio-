// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useState } from "react";
import { soundFx } from "@/lib/soundFx";

interface SkillItem {
  name: string;
  score: number;
}

const skillsLeft: SkillItem[] = [
  { name: "Full-Stack Web (React/Next.js)", score: 98 },
  { name: "Mobile Apps (React Native/Expo)", score: 96 },
  { name: "AI Agent & LLM Orchestration", score: 94 },
  { name: "Enterprise Architecture & ERP", score: 95 },
];

const skillsRight: SkillItem[] = [
  { name: "Backend APIs & Node/Express", score: 94 },
  { name: "Real-time Telemetry & WebSockets", score: 93 },
  { name: "Database & Query Optimization", score: 91 },
  { name: "Performance & Responsive Craft", score: 97 },
];

const toolsList = [
  "Next.js 16",
  "React 19",
  "React Native",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "SQL Server",
  "PostgreSQL",
  "TailwindCSS",
  "Three.js",
  "Claude / OpenAI",
  "Socket.IO",
  "Docker",
];

const flowers = [
  { color: "#f97316", center: "#ffffff", height: 60, petals: 6, delay: 0 },
  { color: "#84cc16", center: "#ffffff", height: 75, petals: 5, delay: 0.2 },
  { color: "#06b6d4", center: "#ffffff", height: 50, petals: 6, delay: 0.1 },
  { color: "#ec4899", center: "#ffffff", height: 80, petals: 7, delay: 0.3 },
  { color: "#f59e0b", center: "#ffffff", height: 65, petals: 6, delay: 0.15 },
  { color: "#8b5cf6", center: "#ffffff", height: 70, petals: 5, delay: 0.25 },
  { color: "#e11d48", center: "#ffffff", height: 85, petals: 7, delay: 0.05 },
  { color: "#10b981", center: "#ffffff", height: 60, petals: 6, delay: 0.35 },
  { color: "#eab308", center: "#ffffff", height: 75, petals: 5, delay: 0.18 },
  { color: "#3b82f6", center: "#ffffff", height: 65, petals: 6, delay: 0.22 },
];

export function SkillMatrixCard() {
  const [hoveredFlower, setHoveredFlower] = useState<number | null>(null);

  const handleFlowerTouch = (index: number) => {
    soundFx.playClick();
    setHoveredFlower(index);
    setTimeout(() => setHoveredFlower(null), 800);
  };

  return (
    <div className="relative group bg-[#111215] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-white/20 lg:col-span-2">
      {/* Background ambient radial glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header & Tool Badge */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
          <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span className="font-semibold text-zinc-300">ENGINEERING & AI SKILL MATRIX</span>
        </div>
        <span className="text-[10px] font-mono text-zinc-500 uppercase">Core Stack 2026</span>
      </div>

      {/* Skills Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-4">
        {/* Left Skills */}
        <div className="md:col-span-5 space-y-2.5">
          {skillsLeft.map((skill) => (
            <div key={skill.name} className="flex items-center justify-between text-xs font-mono group/item hover:text-cyan-400 transition-colors">
              <span className="text-zinc-300 truncate max-w-[80%]">{skill.name}</span>
              <span className="text-zinc-400 font-bold px-2 py-0.5 bg-[#181a20] border border-white/5 rounded-md text-[11px]">
                {skill.score}
              </span>
            </div>
          ))}
        </div>

        {/* Right Skills */}
        <div className="md:col-span-5 space-y-2.5">
          {skillsRight.map((skill) => (
            <div key={skill.name} className="flex items-center justify-between text-xs font-mono group/item hover:text-cyan-400 transition-colors">
              <span className="text-zinc-300 truncate max-w-[80%]">{skill.name}</span>
              <span className="text-zinc-400 font-bold px-2 py-0.5 bg-[#181a20] border border-white/5 rounded-md text-[11px]">
                {skill.score}
              </span>
            </div>
          ))}
        </div>

        {/* Tools Badges Column */}
        <div className="md:col-span-2 border-t md:border-t-0 md:border-l border-white/5 pt-3 md:pt-0 md:pl-4 flex flex-wrap md:flex-col gap-1.5 justify-center">
          <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Key Tools</span>
          {toolsList.slice(0, 7).map((tool) => (
            <span key={tool} className="text-[10px] font-mono px-2 py-0.5 bg-white/5 text-zinc-300 border border-white/5 rounded hover:border-cyan-400/40 transition-colors">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Blooming Flower Garden (Vector Illustration like Zecco's Garden) */}
      <div className="relative h-28 w-full mt-2 pt-2 border-t border-white/5 flex items-end justify-between px-2 overflow-hidden select-none">
        {flowers.map((fl, idx) => {
          const isBloom = hoveredFlower === idx;
          return (
            <div
              key={idx}
              onMouseEnter={() => handleFlowerTouch(idx)}
              onClick={() => handleFlowerTouch(idx)}
              className="relative flex flex-col items-center cursor-pointer transition-transform duration-300 origin-bottom hover:scale-125"
              style={{
                height: `${fl.height + (isBloom ? 15 : 0)}px`,
                animation: `garden-sway ${3 + idx * 0.4}s ease-in-out infinite alternate`,
                animationDelay: `${fl.delay}s`,
              }}
            >
              {/* Flower Head */}
              <div
                className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300"
                style={{
                  transform: isBloom ? "rotate(90deg) scale(1.15)" : "rotate(0deg)",
                }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                  {/* Petals */}
                  <g fill={fl.color}>
                    <circle cx="50" cy="20" r="18" />
                    <circle cx="78" cy="36" r="18" />
                    <circle cx="78" cy="64" r="18" />
                    <circle cx="50" cy="80" r="18" />
                    <circle cx="22" cy="64" r="18" />
                    <circle cx="22" cy="36" r="18" />
                  </g>
                  {/* Flower Center */}
                  <circle cx="50" cy="50" r="14" fill={fl.center} stroke="#111215" strokeWidth="3" />
                  {/* Star Stamen */}
                  <path d="M50 40 L50 60 M40 50 L60 50 M43 43 L57 57 M43 57 L57 43" stroke="#111215" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Stem */}
              <div className="w-1.5 bg-emerald-700/80 flex-1 rounded-full relative">
                {/* Leaf */}
                <div
                  className={`absolute w-3.5 h-2 bg-emerald-600 rounded-full top-1/2 ${
                    idx % 2 === 0 ? "-left-3 rotate-[-30deg]" : "-right-3 rotate-[30deg]"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


