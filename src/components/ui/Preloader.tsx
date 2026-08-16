"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const compilerLogs = [
  "initializing portfolio system...",
  "loading selected case studies...",
  "configuring real-time telemetry...",
  "connecting ideas with technology...",
  "build successful."
];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [currentLog, setCurrentLog] = useState(compilerLogs[0]);

  useEffect(() => {
    // Check if user visited before in this session to make it snappy on repeat navigation
    const hasLoaded = sessionStorage.getItem("mf_portfolio_loaded");
    const speed = hasLoaded ? 12 : 24;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 2;
        if (next >= 100) {
          clearInterval(interval);
          sessionStorage.setItem("mf_portfolio_loaded", "true");
          setTimeout(() => setIsDone(true), 400);
          return 100;
        }

        // Update logs based on progress percentage
        if (next < 25) setCurrentLog(compilerLogs[0]);
        else if (next < 50) setCurrentLog(compilerLogs[1]);
        else if (next < 75) setCurrentLog(compilerLogs[2]);
        else if (next < 95) setCurrentLog(compilerLogs[3]);
        else setCurrentLog(compilerLogs[4]);

        return next;
      });
    }, speed);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] as const }
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#080808] p-8 md:p-16 select-none font-mono"
        >
          {/* Top Status */}
          <div className="flex items-center justify-between text-xs text-[#969696] tracking-wider uppercase">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c7ff35] animate-ping" />
              <span>SYS_BOOT // MF_CORE</span>
            </div>
            <div className="text-right">
              <span>LOCATION: PAKISTAN (PKT)</span>
            </div>
          </div>

          {/* Center Brand / Initials */}
          <div className="flex flex-col items-center justify-center my-auto text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative mb-6"
            >
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-[#f2f0ea] font-sans">
                MF<span className="text-[#c7ff35]">.</span>
              </h1>
              <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-[#969696] mt-2 font-mono">
                Muhammad Faizan
              </p>
            </motion.div>

            {/* Terminal log text */}
            <div className="h-6 flex items-center justify-center">
              <p className="text-xs md:text-sm text-[#969696] font-mono">
                <span className="text-[#c7ff35] mr-2">$</span>
                {currentLog}
                <span className="terminal-cursor !w-2 !h-3.5" />
              </p>
            </div>
          </div>

          {/* Bottom Progress Bar & Percentage */}
          <div className="w-full max-w-4xl mx-auto space-y-4">
            <div className="flex items-end justify-between text-xs md:text-sm font-mono text-[#f2f0ea]">
              <span className="text-[#969696]">FULL-STACK DEVELOPER & PRODUCT BUILDER</span>
              <span className="text-2xl md:text-4xl font-bold tracking-tight text-[#c7ff35]">
                {progress.toString().padStart(3, "0")}%
              </span>
            </div>

            {/* Progress line */}
            <div className="w-full h-[2px] bg-white/10 relative overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-[#c7ff35] shadow-[0_0_15px_#c7ff35]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
