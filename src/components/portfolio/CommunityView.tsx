// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";

interface PolaroidCard {
  id: string;
  title: string;
  event: string;
  year: string;
  color: string;
  badge: string;
  initialX: number;
  initialY: number;
  initialRotate: number;
}

const communityCards: PolaroidCard[] = [
  {
    id: "card-1",
    title: "Lead Speaker at GDG Islamabad DevFest",
    event: "Keynote on Next.js 16 Server Actions & Edge AI",
    year: "2025",
    color: "#a7f3d0", // mint emerald
    badge: "Keynote Speaker",
    initialX: -120,
    initialY: -40,
    initialRotate: -8,
  },
  {
    id: "card-2",
    title: "React Native Deep Dive Workshop",
    event: "Hands-on Architecture for Offline-First Mobile Apps",
    year: "2025",
    color: "#bae6fd", // sky blue
    badge: "Organizer",
    initialX: 110,
    initialY: -70,
    initialRotate: 6,
  },
  {
    id: "card-3",
    title: "National Tech Hackathon 1st Prize",
    event: "Built AI-Powered Logistics Dispatcher in 36 Hours",
    year: "2024",
    color: "#fef08a", // soft yellow
    badge: "1st Place Winner 🏆",
    initialX: -40,
    initialY: 40,
    initialRotate: -3,
  },
  {
    id: "card-4",
    title: "Open-Source UI/UX Library",
    event: "1,200+ GitHub Stars & 50,000+ npm downloads",
    year: "2024",
    color: "#e9d5ff", // soft purple
    badge: "OSS Author",
    initialX: 130,
    initialY: 90,
    initialRotate: 10,
  },
  {
    id: "card-5",
    title: "Mentorship for 50+ Junior Engineers",
    event: "Career Coaching, Code Reviews & Portfolio Audits",
    year: "2023 - Present",
    color: "#fbcfe8", // soft pink
    badge: "Tech Mentor",
    initialX: -150,
    initialY: 100,
    initialRotate: -12,
  },
  {
    id: "card-6",
    title: "AI System Design & WebSockets Bootcamp",
    event: "Live Streamed Sessions with 800+ Live Attendees",
    year: "2024",
    color: "#fed7aa", // soft peach
    badge: "Instructor",
    initialX: 20,
    initialY: -110,
    initialRotate: 4,
  },
];

export function CommunityView() {
  const [topCardId, setTopCardId] = useState<string | null>(null);

  const bringToFront = (id: string) => {
    soundFx.playClick();
    setTopCardId(id);
  };

  return (
    <div className="relative w-full min-h-[90vh] pt-24 pb-20 px-4 flex flex-col items-center justify-center overflow-hidden select-none">
      {/* Massive Typographic Background Watermark */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-[0.07]">
        <span className="text-[15vw] font-black font-grotesk tracking-tighter leading-none text-white">
          WALL
        </span>
        <span className="text-[15vw] font-black font-grotesk tracking-tighter leading-none text-white">
          OF WORK
        </span>
      </div>

      {/* Subtitle / Instructions */}
      <div className="relative z-10 text-center mb-6 pointer-events-none">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-grotesk">
          Community & Impact
        </h2>
        <p className="text-zinc-400 text-xs sm:text-sm font-mono mt-1">
          ✦ Drag and throw the polaroids around the canvas ✦
        </p>
      </div>

      {/* Interactive Draggable Cards Stage */}
      <div className="relative w-full max-w-4xl h-[520px] flex items-center justify-center">
        {communityCards.map((card) => {
          const isTop = topCardId === card.id;
          return (
            <motion.div
              key={card.id}
              drag
              dragConstraints={{ left: -300, right: 300, top: -180, bottom: 180 }}
              dragElastic={0.2}
              whileDrag={{ scale: 1.08, cursor: "grabbing" }}
              onDragStart={() => bringToFront(card.id)}
              onClick={() => bringToFront(card.id)}
              initial={{
                x: card.initialX,
                y: card.initialY,
                rotate: card.initialRotate,
              }}
              style={{
                backgroundColor: card.color,
                zIndex: isTop ? 40 : 10,
              }}
              className="absolute cursor-grab w-64 sm:w-72 rounded-2xl p-4 shadow-2xl flex flex-col justify-between border border-black/10"
            >
              {/* Photo Frame / Illustration Area */}
              <div className="w-full h-44 rounded-xl bg-[#14151a] overflow-hidden relative border border-black/20 flex flex-col justify-between p-3">
                {/* Top Badge */}
                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
                  <span className="bg-white/10 px-2 py-0.5 rounded-full text-white font-semibold">
                    {card.badge}
                  </span>
                  <span>{card.year}</span>
                </div>

                {/* Vector Graphic / Event Icon */}
                <div className="my-auto flex flex-col items-center justify-center text-center">
                  <span className="text-3xl mb-1">
                    {card.id === "card-3" ? "🏆" : card.id === "card-4" ? "📦" : card.id === "card-5" ? "💡" : "🎙️"}
                  </span>
                  <span className="text-xs font-bold text-white font-grotesk px-2 line-clamp-2">
                    {card.title}
                  </span>
                </div>

                {/* Location pin */}
                <div className="text-[10px] font-mono text-zinc-500 truncate text-right">
                  Islamabad & Remote
                </div>
              </div>

              {/* Polaroid Bottom Caption */}
              <div className="pt-3 px-1">
                <h4 className="text-zinc-900 font-bold text-sm leading-tight font-grotesk">
                  {card.title}
                </h4>
                <p className="text-zinc-700 text-xs font-mono mt-1 leading-snug">
                  {card.event}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}


