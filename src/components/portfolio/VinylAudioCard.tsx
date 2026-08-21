// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useState } from "react";
import { soundFx } from "@/lib/soundFx";

export function VinylAudioCard() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);

  const togglePlay = () => {
    soundFx.playClick();
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative group bg-[#111215] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden min-h-[380px] transition-all duration-300 hover:border-white/20">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between text-zinc-500 font-mono text-[11px] uppercase tracking-wider">
        <div className="flex items-center gap-2 text-zinc-400">
          <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
          </svg>
          <span>ENGINEERING LOG / PODCAST</span>
        </div>
        <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-full">
          EPISODE 04
        </span>
      </div>

      {/* Center Audio Player Box */}
      <div className="my-auto bg-[#171920]/90 border border-white/10 rounded-xl p-4 sm:p-5 shadow-2xl backdrop-blur-md">
        {/* Device Label */}
        <div className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase mb-4 text-center border-b border-white/5 pb-2">
          THE PRAGMATIC ENGINEER
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* 3D Vinyl Record */}
          <div className="relative flex-shrink-0">
            <div
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-[#050505] via-[#202025] to-[#0a0a0c] border-2 border-zinc-700 p-1 flex items-center justify-center shadow-lg transition-transform duration-700 ${
                isPlaying ? "animate-[spin_4s_linear_infinite]" : ""
              }`}
            >
              {/* Vinyl Grooves */}
              <div className="w-full h-full rounded-full border border-white/10 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center">
                  {/* Center Label */}
                  <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-[#171920] flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-[#111215]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Play Button Overlay */}
            <button
              onClick={togglePlay}
              className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          </div>

          {/* Track Details & Waveform */}
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-bold text-sm sm:text-base truncate font-grotesk">
              Blending Enterprise with AI
            </h4>
            <p className="text-zinc-400 text-xs font-mono mb-3">Muhammad Faizan · 06:53</p>

            {/* Progress Bar */}
            <div className="relative w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${isPlaying ? 68 : progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <span>{isPlaying ? "04:41" : "02:24"}</span>
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3 text-emerald-400 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                <span>Spotify Feed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
        <span>Available on Apple Podcasts & Spotify</span>
        <span className="text-emerald-400 font-semibold cursor-pointer hover:underline">
          Listen Full (32m) ↗
        </span>
      </div>
    </div>
  );
}


