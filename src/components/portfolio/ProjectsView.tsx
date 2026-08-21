// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useState } from "react";
import { soundFx } from "@/lib/soundFx";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  metrics: string;
  stack: string[];
  color: string;
  link?: string;
  details: string[];
}

const portfolioProjects: ProjectItem[] = [
  {
    id: "dome",
    title: "DOME ERP & Operations",
    category: "Enterprise Web Platform",
    description:
      "Enterprise management portal streamlining multi-department workflows, approvals, permissions, and automated financial reporting.",
    metrics: "40% faster approvals · 10k+ daily transactions",
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "TailwindCSS"],
    color: "#38bdf8",
    details: [
      "Dynamic permission matrices and role-based access control",
      "Real-time operational dashboard with analytical charts",
      "Secure document processing and exportable audit logs",
    ],
  },
  {
    id: "matrix",
    title: "Matrix Fleet Telematics",
    category: "Real-Time Tracking & IoT",
    description:
      "Mobile and web telemetry application offering sub-second GPS vehicle tracking, route playback, geofencing, and driver behavior analytics.",
    metrics: "Sub-second sync · 5,000+ active connected devices",
    stack: ["React Native", "Expo", "Socket.IO", "Node.js", "MongoDB"],
    color: "#10b981",
    details: [
      "Live GPS tracking with custom map vector layers",
      "Automated geofence alerts and trip timeline reconstructions",
      "Offline cache sync for spotty cellular connectivity",
    ],
  },
  {
    id: "grn",
    title: "GRN Warehouse & Scanner",
    category: "Logistics & Supply Chain",
    description:
      "High-speed barcode scanning and warehouse goods receipt note processing mobile app with ERP integration.",
    metrics: "99.8% scanning accuracy · 60% reduction in dock wait times",
    stack: ["React Native", "Expo Camera", "REST APIs", "SQL Server"],
    color: "#f59e0b",
    details: [
      "Hardware-accelerated camera barcode and QR scanning",
      "Direct warehouse inventory ledger reconciliation",
      "Bulk offline scanning queue with auto-retry sync",
    ],
  },
  {
    id: "signal",
    title: "Signal Real-Time GPS Engine",
    category: "High-Throughput Backend",
    description:
      "Distributed telemetry ingestion engine capable of processing thousands of sensor telemetry packets per second.",
    metrics: "15,000 req/sec · 99.99% system uptime",
    stack: ["Node.js", "Express", "Redis", "MongoDB", "WebSockets"],
    color: "#f43f5e",
    details: [
      "Clustered microservices with Redis Pub/Sub backplane",
      "Anomaly detection for vehicle speeds and route deviations",
      "REST & WebSocket streaming endpoints for web & mobile",
    ],
  },
  {
    id: "ayat",
    title: "Ayat Quran & Prayer Companion",
    category: "Mobile Application",
    description:
      "Feature-rich spiritual companion with accurate prayer times, offline Quran recitations, audio bookmarking, and Qibla compass.",
    metrics: "50,000+ downloads · 4.9 App Store rating",
    stack: ["React Native", "Expo", "AsyncStorage", "Audio Engine"],
    color: "#8b5cf6",
    details: [
      "Offline audio player with background playback and auto-scroll",
      "Precise astronomical prayer calculation algorithms",
      "Hardware compass sensor orientation for Qibla direction",
    ],
  },
  {
    id: "citi",
    title: "Citi Commerce B2B Portal",
    category: "E-Commerce & Wholesale",
    description:
      "Modern headless B2B marketplace featuring customized pricing tiers, tiered bulk orders, and real-time inventory synchronizations.",
    metrics: "$2.4M GMV · 250ms median page load speed",
    stack: ["Next.js 16", "React 19", "Node.js", "WooCommerce API", "TailwindCSS"],
    color: "#06b6d4",
    details: [
      "Custom wholesale tiered price calculators",
      "Instant multi-line quick purchase order forms",
      "Automated invoice and packing slip generation",
    ],
  },
  {
    id: "luma",
    title: "Luma Wearable & WatchOS",
    category: "Wearable Tech & Vitals",
    description:
      "Companion wearable application streaming real-time heart rate, activity metrics, and haptic feedback alerts.",
    metrics: "Ultra-low battery footprint · 60fps animations",
    stack: ["React Native", "HealthKit", "Google Fit", "WebSockets"],
    color: "#ec4899",
    details: [
      "Seamless bi-directional phone to watch sync",
      "Custom circular charts and progress rings",
      "Emergency high heart-rate haptic triggers",
    ],
  },
  {
    id: "civic",
    title: "Civic Clean Energy Grid",
    category: "Dashboard & Data Viz",
    description:
      "Interactive energy management console monitoring solar generation, battery storage capacity, and power grid stability.",
    metrics: "Monitoring 45MW grid capacity across 3 regions",
    stack: ["React", "TypeScript", "D3.js", "Express", "PostgreSQL"],
    color: "#eab308",
    details: [
      "Real-time energy flow animated vector graphs",
      "Predictive solar storage modeling algorithms",
      "Incident management and automated operator dispatch",
    ],
  },
];

export function ProjectsView() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleCardClick = (project: ProjectItem) => {
    soundFx.playClick();
    setSelectedProject(project);
  };

  return (
    <div className="w-full max-w-7xl mx-auto pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-grotesk">
          Projects
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base font-mono mt-2 max-w-md mx-auto">
          Explore production-grade enterprise platforms, mobile apps, and scalable web architectures.
        </p>
      </div>

      {/* Grid of OS Folder-Style Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolioProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleCardClick(project)}
            className="group relative cursor-pointer flex flex-col transition-all duration-300 hover:-translate-y-2"
          >
            {/* Top Folder Tab Shape */}
            <div className="relative z-10 w-28 h-6 bg-[#181a22] border-t border-l border-r border-white/10 rounded-t-xl px-3 flex items-center">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
              <span className="ml-2 text-[10px] font-mono text-zinc-400 truncate uppercase">
                {project.id}
              </span>
            </div>

            {/* Folder Body Container */}
            <div className="relative bg-[#121318] border border-white/10 rounded-b-2xl rounded-tr-2xl p-5 pt-6 shadow-xl overflow-hidden group-hover:border-white/25 transition-colors">
              {/* Stacked Preview Sheet Sliding Out */}
              <div className="relative w-full h-32 mb-4 rounded-xl bg-gradient-to-b from-[#1c1f2b] to-[#0d0e14] border border-white/10 p-3 flex flex-col justify-between overflow-hidden shadow-inner group-hover:scale-[1.02] transition-transform">
                {/* Mock Code / UI lines */}
                <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500/80" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 truncate">
                    {project.category}
                  </span>
                </div>

                {/* Big Center Graphic / Monogram */}
                <div className="flex items-center justify-center my-auto">
                  <span
                    className="text-2xl font-black font-grotesk tracking-wider"
                    style={{ color: project.color }}
                  >
                    {project.title.split(" ")[0]}
                  </span>
                </div>

                {/* Metric pill */}
                <div className="text-[10px] font-mono text-zinc-400 truncate">
                  ⚡ {project.metrics.split("·")[0]}
                </div>
              </div>

              {/* Title & Category */}
              <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors font-grotesk">
                {project.title}
              </h3>
              <p className="text-xs text-zinc-400 font-mono mt-0.5">{project.category}</p>

              {/* Description preview */}
              <p className="text-xs text-zinc-500 line-clamp-2 mt-2 leading-relaxed">
                {project.description}
              </p>

              {/* Bottom Tags */}
              <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/5">
                {project.stack.slice(0, 3).map((st) => (
                  <span
                    key={st}
                    className="text-[10px] font-mono px-2 py-0.5 bg-white/5 text-zinc-300 rounded border border-white/5"
                  >
                    {st}
                  </span>
                ))}
                {project.stack.length > 3 && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 text-zinc-500">
                    +{project.stack.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#12141a] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
            {/* Modal Ambient Glow */}
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ backgroundColor: selectedProject.color }}
            />

            {/* Close Button */}
            <button
              onClick={() => {
                soundFx.playClick();
                setSelectedProject(null);
              }}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: selectedProject.color }}
              />
              <span className="text-xs font-mono text-zinc-400 uppercase">
                {selectedProject.category}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-grotesk">
              {selectedProject.title}
            </h3>

            <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
              {selectedProject.description}
            </p>

            {/* Metrics Callout */}
            <div className="my-5 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
              <span className="text-xl">🚀</span>
              <div>
                <div className="text-xs font-mono text-zinc-400 uppercase">Key Results</div>
                <div className="text-sm font-bold text-white">{selectedProject.metrics}</div>
              </div>
            </div>

            {/* Architecture Highlights */}
            <div className="space-y-2 mb-6">
              <div className="text-xs font-mono text-zinc-400 uppercase">
                Architecture & Features
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 list-disc list-inside">
                {selectedProject.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Chips */}
            <div className="mb-6">
              <div className="text-xs font-mono text-zinc-400 uppercase mb-2">Technologies Used</div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((st) => (
                  <span
                    key={st}
                    className="text-xs font-mono px-3 py-1 bg-white/10 text-white rounded-full border border-white/10"
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 text-xs font-mono font-bold bg-white text-black rounded-full hover:bg-zinc-200 transition-colors"
              >
                Inquire About Architecture ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


