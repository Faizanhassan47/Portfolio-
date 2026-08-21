// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useState } from "react";
import { soundFx } from "@/lib/soundFx";

interface AIProject {
  number: string;
  title: string;
  summary: string;
  type: string;
  role: string;
  tools: string;
  skill: string;
  concept: string;
  liveLink: string;
  features: string[];
  mockupPrompt: string;
  mockupOutput: string;
}

const aiProjectsList: AIProject[] = [
  {
    number: "01",
    title: "Autonomous Agentic Workflow Assistant",
    summary:
      "Engineered an enterprise AI orchestration assistant that analyzes operational requirements, auto-generates data pipelines, creates audit trails, and synchronizes ERP tasks across departments.",
    type: "AI Agent Orchestration",
    role: "Lead Full-Stack AI Engineer",
    tools: "Next.js 16, Claude 3.7 Sonnet, OpenAI API, LangChain, Node.js",
    skill: "Prompt Engineering, Function Calling, Streaming UI, TypeScript",
    concept: "Neo-Brutalism & Modern Bento",
    liveLink: "https://github.com/Faizanhassan47",
    features: [
      "Dynamic prompt graph with multi-step reasoning",
      "Streaming token output with real-time markdown renderer",
      "Automated schema validation and database sync",
      "Multi-tenant memory persistence with vector embeddings",
      "One-click export to PDF, DOCX, and JSON formats",
    ],
    mockupPrompt: "Generate logistics dispatch summary for 45 vehicles in zone North...",
    mockupOutput:
      "✓ Optimized 12 routes\n✓ 18.4% fuel cost reduction calculated\n✓ Dispatched telemetry triggers to mobile drivers via WebSockets.",
  },
  {
    number: "02",
    title: "Predictive GPS Telematics & Anomaly AI",
    summary:
      "Real-time sensor stream processor using lightweight predictive models to detect dangerous driver acceleration, fuel anomalies, and preventive maintenance triggers.",
    type: "IoT & Real-time AI",
    role: "IoT Backend Architect",
    tools: "Python, Node.js, TimescaleDB, WebSockets, React Native",
    skill: "Sensor Streaming, Statistical Forecasting, Edge Optimization",
    concept: "Cyberpunk Telemetry HUD",
    liveLink: "https://github.com/Faizanhassan47",
    features: [
      "Sub-second packet analysis across 5,000+ continuous devices",
      "Automated collision & emergency geofence detection",
      "Battery-efficient edge compute calculations for mobile clients",
      "Interactive map overlays and telemetry replay visualizer",
    ],
    mockupPrompt: "Analyze trip #8492 speed spikes on Highway M-2...",
    mockupOutput:
      "⚠ 3 harsh braking incidents detected at KM 142.\nEstimated brake pad wear: +4.2%.\nMaintenance ticket scheduled for Depot B.",
  },
  {
    number: "03",
    title: "Intelligent Warehouse Barcode & OCR Suite",
    summary:
      "AI-assisted OCR & barcode processing application that decodes damaged thermal labels, extracts SKU numbers, and reconciles purchase orders with 99.8% precision.",
    type: "Computer Vision & OCR",
    role: "Mobile & Vision Engineer",
    tools: "React Native, Expo Camera, PyTorch / Tesseract, Express",
    skill: "Edge Vision, Mobile Camera Calibration, ERP Integration",
    concept: "Industrial Ergonomic UI",
    liveLink: "https://github.com/Faizanhassan47",
    features: [
      "Instant on-device OCR inference without server roundtrip lag",
      "Automatic perspective warping and contrast enhancement for blurry labels",
      "Direct SAP & ERP database two-way reconciliation",
      "Full offline sync queue with automatic exponential backoff",
    ],
    mockupPrompt: "Scan damaged thermal GRN invoice pallet #9928...",
    mockupOutput:
      "✓ Matched PO #77412 (98.9% confidence)\n✓ 240 units verified\n✓ Staged to Aisle 4, Bay 12.",
  },
];

export function AIProjectsView() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  return (
    <div className="w-full max-w-7xl mx-auto pt-24 pb-20 px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-grotesk">
          AI Projects & Systems
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base font-mono mt-2 max-w-lg mx-auto">
          Deep-dive case studies into intelligent agent workflows, predictive telemetry, and vision systems.
        </p>
      </div>

      {/* Case Studies List */}
      <div className="space-y-12">
        {aiProjectsList.map((project, idx) => (
          <div
            key={project.number}
            className="bg-[#111216] border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl transition-all duration-300 hover:border-cyan-500/30"
          >
            {/* Project Title & Number */}
            <div className="flex items-baseline gap-3 mb-6 border-b border-white/10 pb-4">
              <span className="text-cyan-400 font-mono font-bold text-lg sm:text-xl">
                {project.number}.
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-grotesk tracking-tight">
                {project.title}
              </h3>
            </div>

            {/* 3-Column Bento Case Study Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Summary & Overview Meta */}
              <div className="lg:col-span-4 space-y-6">
                <p className="text-sm text-zinc-300 leading-relaxed">{project.summary}</p>

                <div className="space-y-3 pt-4 border-t border-white/5 font-mono text-xs">
                  <div className="text-zinc-400 font-bold uppercase tracking-wider text-[11px] mb-2">
                    Overview
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-zinc-500">TYPE</span>
                    <span className="text-zinc-300 font-semibold">{project.type}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-zinc-500">ROLE</span>
                    <span className="text-zinc-300">{project.role}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-zinc-500">TOOL</span>
                    <span className="text-cyan-400 truncate max-w-[60%]">{project.tools}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-zinc-500">SKILL</span>
                    <span className="text-zinc-300 truncate max-w-[60%]">{project.skill}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-zinc-500">LIVE LINK</span>
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => soundFx.playClick()}
                      className="text-cyan-400 hover:underline flex items-center gap-1 font-bold"
                    >
                      <span>Explore Repo</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Center Column: Core Features */}
              <div className="lg:col-span-4 bg-[#161820]/70 border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="text-zinc-400 font-mono text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span>CORE ARCHITECTURE & FEATURES</span>
                  </div>
                  <ul className="space-y-3 text-xs sm:text-sm text-zinc-300 font-mono">
                    {project.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Interactive Live Simulation Mockup */}
              <div className="lg:col-span-4 bg-[#0a0b0e] border border-white/10 rounded-2xl p-5 font-mono text-xs flex flex-col justify-between shadow-inner">
                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[10px] text-zinc-500">AI AGENT ENGINE</span>
                </div>

                {/* Prompt Box */}
                <div className="bg-[#14151c] p-3 rounded-lg border border-white/5 mb-3">
                  <div className="text-[10px] text-zinc-500 uppercase mb-1">Input Prompt</div>
                  <p className="text-zinc-300 text-xs">{project.mockupPrompt}</p>
                </div>

                {/* Output Box with green monospace */}
                <div className="bg-[#14151c] p-3 rounded-lg border border-cyan-500/20 text-emerald-400 font-mono text-xs whitespace-pre-line leading-relaxed flex-1">
                  {project.mockupOutput}
                </div>

                <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-zinc-500">
                  <span>Latency: 42ms</span>
                  <span className="text-cyan-400">Tokens/sec: 118</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


