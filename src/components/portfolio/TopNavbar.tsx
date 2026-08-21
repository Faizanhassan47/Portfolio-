// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useEffect, useState } from "react";
import { soundFx } from "@/lib/soundFx";

export type NavTab = "dashboard" | "projects" | "community" | "ai";
export type ViewMode = "2D" | "3D" | "VR" | "AR";

interface TopNavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

export function TopNavbar({
  activeTab,
  setActiveTab,
  viewMode,
  setViewMode,
}: TopNavbarProps) {
  const [speed, setSpeed] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  // Speed calculation from mouse velocity + scroll velocity
  useEffect(() => {
    let lastX = 0;
    let lastY = 0;
    let lastTime = Date.now();
    let timeoutId: NodeJS.Timeout;

    const handlePointerMove = (e: PointerEvent) => {
      const now = Date.now();
      const dt = (now - lastTime) / 1000;
      if (dt > 0.05) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const currentSpeed = Math.round(dist / dt);
        setSpeed(Math.min(currentSpeed, 1999));
        lastX = e.clientX;
        lastY = e.clientY;
        lastTime = now;

        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setSpeed(0);
        }, 150);
      }
    };

    const handleScroll = () => {
      setSpeed(Math.floor(Math.random() * 40 + 80));
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setSpeed(0);
      }, 200);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  const handleTabClick = (tab: NavTab) => {
    soundFx.playTabSwitch();
    setActiveTab(tab);
  };

  const handleModeClick = (mode: ViewMode) => {
    soundFx.playClick();
    setViewMode(mode);
  };

  const handleSoundToggle = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 flex items-center justify-between pointer-events-none backdrop-blur-[2px]">
      {/* Left Pill: Mode Switcher */}
      <div className="flex items-center gap-1 bg-[#141416]/90 border border-white/10 p-1 rounded-full shadow-lg pointer-events-auto backdrop-blur-md">
        <span className="font-extrabold tracking-tight text-white text-xs sm:text-sm pl-3 pr-2 select-none uppercase font-grotesk">
          FAIZAN
        </span>
        {(["2D", "3D", "VR", "AR"] as ViewMode[]).map((mode) => {
          const isActive = viewMode === mode;
          return (
            <button
              key={mode}
              onClick={() => handleModeClick(mode)}
              className={`px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-full transition-all duration-200 uppercase ${
                isActive
                  ? "bg-white text-black font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {mode}
            </button>
          );
        })}
      </div>

      {/* Center Capsule: Main Navigation */}
      <nav className="flex items-center bg-[#141416]/90 border border-white/10 p-1 rounded-full shadow-lg pointer-events-auto backdrop-blur-md">
        {[
          { id: "dashboard", label: "Dashboard" },
          { id: "projects", label: "Projects" },
          { id: "community", label: "Community" },
          { id: "ai", label: "AI" },
        ].map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id as NavTab)}
              className={`relative px-3.5 sm:px-5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 ${
                isActive
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Right Controls: Speed Meter, Sound Toggle, Avatar */}
      <div className="flex items-center gap-2 pointer-events-auto">
        {/* Speed meter */}
        <div className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 bg-[#141416]/90 border border-white/10 rounded-full text-xs font-mono text-zinc-300 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{speed} px/s</span>
        </div>

        {/* Audio Toggle */}
        <button
          onClick={handleSoundToggle}
          title={isMuted ? "Unmute Sound FX" : "Mute Sound FX"}
          className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 bg-[#141416]/90 border border-white/10 rounded-full text-zinc-300 hover:text-white transition-all backdrop-blur-md"
        >
          {isMuted ? (
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
              />
            </svg>
          ) : (
            <div className="flex items-end gap-[2px] h-3.5">
              <span className="w-[2px] bg-emerald-400 h-2 animate-[soundwave_0.8s_ease_infinite]" />
              <span className="w-[2px] bg-emerald-400 h-3.5 animate-[soundwave_0.6s_ease_infinite_0.2s]" />
              <span className="w-[2px] bg-emerald-400 h-1.5 animate-[soundwave_0.7s_ease_infinite_0.4s]" />
              <span className="w-[2px] bg-emerald-400 h-3 animate-[soundwave_0.5s_ease_infinite_0.1s]" />
            </div>
          )}
        </button>

        {/* Profile Avatar */}
        <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/20 overflow-hidden bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white shadow-inner">
          MF
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#141416] rounded-full" />
        </div>
      </div>
    </header>
  );
}


