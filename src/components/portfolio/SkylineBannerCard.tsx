// @ts-nocheck
/* eslint-disable */
"use client";

import React from "react";

export function SkylineBannerCard() {
  return (
    <div className="relative group bg-[#111215] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden min-h-[380px] transition-all duration-300 hover:border-white/20">
      {/* Night Sky Gradient with Stars */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0e14] via-[#121722] to-[#1c131a] opacity-90" />

      {/* Twinkling Stars */}
      <div className="absolute inset-0 opacity-60 pointer-events-none">
        <span className="absolute top-[15%] left-[20%] w-1 h-1 bg-white rounded-full animate-ping" />
        <span className="absolute top-[25%] left-[65%] w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse" />
        <span className="absolute top-[10%] left-[80%] w-1 h-1 bg-amber-200 rounded-full animate-ping" />
        <span className="absolute top-[35%] left-[40%] w-1 h-1 bg-white rounded-full opacity-70" />
      </div>

      {/* Top Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-2">
          <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>SYSTEMS ARCHITECT & BUILDER</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-grotesk max-w-sm">
          Senior Full-Stack & Mobile Developer — AI
        </h3>
      </div>

      {/* Illuminated Cityscape & Skyline Graphic */}
      <div className="relative z-10 mt-auto pt-8">
        <svg viewBox="0 0 500 200" className="w-full h-44 drop-shadow-2xl">
          <defs>
            <linearGradient id="towerGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="60%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="warmBuilding" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>

          {/* Background Buildings */}
          <rect x="30" y="80" width="35" height="120" fill="#1e293b" opacity="0.6" />
          <rect x="75" y="60" width="45" height="140" fill="#0f172a" opacity="0.8" />
          <rect x="190" y="70" width="40" height="130" fill="#1e293b" opacity="0.6" />
          <rect x="340" y="65" width="50" height="135" fill="#0f172a" opacity="0.8" />
          <rect x="400" y="85" width="40" height="115" fill="#1e293b" opacity="0.7" />

          {/* Iconic Center Spire / One World Trade style tower */}
          <polygon points="140,20 148,20 155,190 133,190" fill="url(#towerGlow)" />
          <line x1="144" y1="5" x2="144" y2="20" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="144" cy="5" r="3" fill="#ffffff" className="animate-ping" />

          {/* Foreground Modern Buildings with Lit Windows */}
          <rect x="90" y="95" width="38" height="105" fill="#090d16" stroke="#334155" strokeWidth="0.5" />
          <circle cx="100" cy="110" r="1.5" fill="#fef08a" />
          <circle cx="115" cy="110" r="1.5" fill="#fef08a" />
          <circle cx="100" cy="125" r="1.5" fill="#fef08a" />
          <circle cx="115" cy="140" r="1.5" fill="#38bdf8" />
          <circle cx="100" cy="155" r="1.5" fill="#fef08a" />

          <rect x="160" y="105" width="55" height="95" fill="url(#warmBuilding)" opacity="0.85" />
          <circle cx="175" cy="120" r="1.5" fill="#ffffff" />
          <circle cx="195" cy="120" r="1.5" fill="#ffffff" />
          <circle cx="175" cy="135" r="1.5" fill="#ffffff" />
          <circle cx="195" cy="135" r="1.5" fill="#f59e0b" />
          <circle cx="185" cy="150" r="1.5" fill="#ffffff" />

          <rect x="225" y="85" width="45" height="115" fill="#0b1120" stroke="#1e293b" strokeWidth="0.5" />
          <circle cx="238" cy="100" r="1.5" fill="#38bdf8" />
          <circle cx="255" cy="100" r="1.5" fill="#38bdf8" />
          <circle cx="238" cy="115" r="1.5" fill="#ffffff" />
          <circle cx="255" cy="130" r="1.5" fill="#38bdf8" />

          <rect x="280" y="110" width="50" height="90" fill="#111827" />
          <circle cx="295" cy="125" r="1.5" fill="#fef08a" />
          <circle cx="315" cy="125" r="1.5" fill="#fef08a" />
          <circle cx="295" cy="145" r="1.5" fill="#fef08a" />

          {/* Waterfront / Base reflection line */}
          <line x1="0" y1="195" x2="500" y2="195" stroke="#38bdf8" strokeWidth="1" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}


