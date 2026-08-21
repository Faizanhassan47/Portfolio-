// @ts-nocheck
/* eslint-disable */
"use client";

import React from "react";
import { soundFx } from "@/lib/soundFx";

interface ProfileCardProps {
  onLearnMore?: () => void;
}

export function ProfileCard({ onLearnMore }: ProfileCardProps) {
  return (
    <div className="relative group bg-[#111215] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-white/20">
      {/* Background ambient radial glow */}
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10">
        <span className="text-zinc-500 font-mono text-[11px] tracking-wider uppercase block mb-1">
          I am
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-grotesk">
          Muhammad Faizan <span className="text-zinc-400 font-normal text-lg">(Faizan)</span>
        </h2>
        <p className="text-emerald-400 text-xs font-mono mt-0.5">
          Full-Stack & Mobile Developer — AI Architect
        </p>
      </div>

      {/* Stylized Illustrated Portrait / Vector Avatar Art */}
      <div className="relative my-5 flex items-center justify-center">
        <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl bg-gradient-to-b from-[#181a20] to-[#0c0d10] border border-white/10 flex items-center justify-center p-3 overflow-hidden group-hover:border-emerald-500/30 transition-colors">
          {/* Subtle Grid behind avatar */}
          <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:12px_12px] opacity-30" />

          {/* Stylized Vector Portrait SVG */}
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full text-zinc-300 relative z-10 transition-transform duration-500 group-hover:scale-105"
            fill="none"
          >
            {/* Ambient Aura */}
            <circle cx="100" cy="100" r="70" fill="url(#avatarGlow)" opacity="0.15" />
            <defs>
              <radialGradient id="avatarGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            {/* Shoulders & Suit */}
            <path
              d="M30 190 C40 145, 70 135, 100 135 C130 135, 160 145, 170 190"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Shirt Collar */}
            <path d="M85 136 L100 160 L115 136" stroke="#10b981" strokeWidth="2" fill="none" />
            <path d="M100 160 L100 190" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Neck */}
            <path d="M85 115 L85 138 C85 145 115 145 115 138 L115 115" stroke="currentColor" strokeWidth="2" fill="#181a20" />

            {/* Head Contour */}
            <path
              d="M72 75 C72 45, 128 45, 128 75 C128 105, 118 125, 100 125 C82 125, 72 105, 72 75 Z"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="#181a20"
            />

            {/* Hair */}
            <path
              d="M68 70 C68 35, 95 30, 100 30 C105 30, 132 35, 132 70 C125 50, 75 50, 68 70 Z"
              fill="currentColor"
            />

            {/* Glasses / Modern Minimalist Eyewear */}
            <rect x="76" y="70" width="18" height="13" rx="3" stroke="#10b981" strokeWidth="2" fill="rgba(16,185,129,0.1)" />
            <rect x="106" y="70" width="18" height="13" rx="3" stroke="#10b981" strokeWidth="2" fill="rgba(16,185,129,0.1)" />
            <line x1="94" y1="76" x2="106" y2="76" stroke="#10b981" strokeWidth="2" />

            {/* Nose & Smile */}
            <path d="M98 87 L100 93 L96 95" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M89 104 Q100 112 111 104" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>

          {/* Active Status Badge */}
          <div className="absolute bottom-2 left-2 right-2 bg-[#121316]/90 backdrop-blur-md border border-white/10 rounded-lg px-2.5 py-1 flex items-center justify-between text-[10px] font-mono text-zinc-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for 2026 Projects</span>
            </span>
            <span className="text-zinc-500">PKT</span>
          </div>
        </div>
      </div>

      {/* Bio Statement & Action */}
      <div className="relative z-10">
        <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed mb-3">
          Pixels, scalable code, and 6+ years of engineering mastery. AI didn’t replace the craft — it sharpened my systems and speed.
        </p>
        <button
          onClick={() => {
            soundFx.playClick();
            if (onLearnMore) onLearnMore();
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-emerald-400 transition-colors group/btn"
        >
          <span>Explore Biography & Tech</span>
          <span className="transition-transform group-hover/btn:translate-x-1">→</span>
        </button>
      </div>
    </div>
  );
}


