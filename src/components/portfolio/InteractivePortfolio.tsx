// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useState, useEffect } from "react";
import { TopNavbar, NavTab, ViewMode } from "./TopNavbar";
import { DashboardView } from "./DashboardView";
import { ProjectsView } from "./ProjectsView";
import { CommunityView } from "./CommunityView";
import { AIProjectsView } from "./AIProjectsView";
import { NomineeBadge } from "./NomineeBadge";

export function InteractivePortfolio() {
  const [activeTab, setActiveTab] = useState<NavTab>("dashboard");
  const [viewMode, setViewMode] = useState<ViewMode>("2D");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (viewMode === "3D") {
        const xOffset = (e.clientX / window.innerWidth - 0.5) * 16;
        const yOffset = (e.clientY / window.innerHeight - 0.5) * -16;
        setMousePos({ x: xOffset, y: yOffset });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [viewMode]);

  return (
    <div className="relative min-h-screen bg-[#09090b] text-white selection:bg-emerald-500 selection:text-black overflow-x-hidden font-sans">
      {/* Background Dot Matrix Pattern with Cyan/Blue Glow Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px] opacity-70" />
        {/* Top edge glow */}
        <div className="absolute top-0 left-0 right-0 h-44 bg-gradient-to-b from-sky-500/10 via-cyan-500/5 to-transparent blur-2xl" />
        {/* Bottom subtle glow */}
        <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-emerald-500/10 to-transparent blur-2xl" />
      </div>

      {/* Floating Top Navigation */}
      <TopNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {/* Floating Side Nominee Badge */}
      <NomineeBadge />

      {/* Main Content Area with 3D Spatial Tilt Mode Support */}
      <main
        style={
          viewMode === "3D"
            ? {
                perspective: "1200px",
                transform: `rotateX(${10 + mousePos.y}deg) rotateY(${
                  -6 + mousePos.x
                }deg) scale(0.94)`,
                transition: "transform 0.15s ease-out",
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="relative z-10 transition-all duration-500"
      >
        {activeTab === "dashboard" && (
          <DashboardView onExploreProjects={() => setActiveTab("projects")} />
        )}
        {activeTab === "projects" && <ProjectsView />}
        {activeTab === "community" && <CommunityView />}
        {activeTab === "ai" && <AIProjectsView />}
      </main>

      {/* Footer Minimalist Credit */}
      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-xs font-mono text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Muhammad Faizan. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Faizanhassan47"
              target="_blank"
              rel="noreferrer"
              className="hover:text-emerald-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/m-faizan-dev"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:faizanhassan47@gmail.com"
              className="hover:text-white transition-colors"
            >
              faizanhassan47@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}


