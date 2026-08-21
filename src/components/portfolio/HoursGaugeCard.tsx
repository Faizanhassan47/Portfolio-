// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useEffect, useState } from "react";

export function HoursGaugeCard() {
  const targetHours = 14850;
  const [displayHours, setDisplayHours] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const startTime = Date.now();

    const frame = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      setDisplayHours(Math.floor(ease * targetHours));
      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };
    requestAnimationFrame(frame);
  }, []);

  return (
    <div className="relative group bg-[#111215] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-white/20">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-gradient-to-tr from-amber-500/10 via-emerald-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center gap-2 text-zinc-500 font-mono text-[11px] uppercase tracking-wider">
        <svg
          className="w-3.5 h-3.5 text-emerald-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>DEVELOPMENT TIME SPENT</span>
      </div>

      {/* Big Counter */}
      <div className="my-auto py-4 text-center">
        <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-grotesk">
          {displayHours.toLocaleString()}
        </div>
        <p className="text-zinc-400 text-xs sm:text-sm font-mono mt-1">
          Total Engineering & Architecture Hours
        </p>
      </div>

      {/* Interactive Timeline Arc Gauge (2018 Islamabad -> 2026 Global) */}
      <div className="relative mt-2">
        <svg viewBox="0 0 300 140" className="w-full h-auto">
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="40%" stopColor="#10b981" />
              <stop offset="80%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Track */}
          <path
            d="M 20 130 A 130 130 0 0 1 280 130"
            fill="none"
            stroke="#22252c"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Active Gradient Arc with Glow */}
          <path
            d="M 20 130 A 130 130 0 0 1 280 130"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            filter="url(#glow)"
            strokeDasharray="408"
            strokeDashoffset="20"
            className="transition-all duration-1000"
          />

          {/* Indicator Dot at peak progress */}
          <circle
            cx="150"
            cy="15"
            r="7"
            fill="#06b6d4"
            stroke="#ffffff"
            strokeWidth="3"
            className="animate-pulse"
          />

          {/* Year Markers & Milestones */}
          <text x="20" y="138" fill="#ffffff" fontSize="16" fontWeight="bold" fontFamily="monospace">
            2018
          </text>
          <text x="75" y="136" fill="#71717a" fontSize="9" fontFamily="monospace">
            ISLAMABAD
          </text>
          <text x="185" y="136" fill="#71717a" fontSize="9" fontFamily="monospace">
            GLOBAL
          </text>
          <text x="238" y="138" fill="#ffffff" fontSize="16" fontWeight="bold" fontFamily="monospace">
            2026
          </text>
        </svg>
      </div>
    </div>
  );
}


