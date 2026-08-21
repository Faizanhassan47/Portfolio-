// @ts-nocheck
/* eslint-disable */
"use client";

import { ArrowUp, Mail, Globe, Terminal, Phone, MapPin } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/ui/Icons";
import { personalInfo } from "@/data/experience";
import { formatPakistanTime } from "@/lib/utils";
import { useEffect, useState } from "react";

export function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(formatPakistanTime());
    const interval = setInterval(() => {
      setTime(formatPakistanTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#050505] border-t border-white/10 pt-20 pb-12 text-[#f2f0ea] relative overflow-hidden font-sans">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#c7ff35]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Big Editorial Statement */}
        <div className="border-b border-white/10 pb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-4">
            <Terminal className="w-4 h-4" />
            <span>08 // SYSTEM_DISPATCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight uppercase leading-[0.95]">
            DESIGNED WITH INTENTION.
            <br />
            <span className="text-[#969696]">ENGINEERED TO PERFORM.</span>
          </h2>
          <p className="mt-6 text-sm md:text-base text-[#969696] max-w-2xl font-mono">
            Complex behind the scenes. Simple where it matters. Built with curiosity, code, and a relentless focus on real business impact.
          </p>
        </div>

        {/* Middle Navigation & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-14 border-b border-white/10 text-xs font-mono">
          {/* Col 1: Identity */}
          <div className="space-y-3">
            <span className="text-[#969696] uppercase tracking-wider block">// IDENTITY</span>
            <p className="text-sm font-bold text-[#f2f0ea] font-sans">
              Muhammad Faizan
            </p>
            <p className="text-[#969696] leading-relaxed">
              Mobile & Web Application Developer specializing in React Native, Expo, Full-Stack Node.js/Express, MongoDB, and WordPress.
            </p>
          </div>

          {/* Col 2: Location & Clock */}
          <div className="space-y-3">
            <span className="text-[#969696] uppercase tracking-wider block">// LOCATION & STATUS</span>
            <div className="flex items-center gap-2 text-[#f2f0ea]">
              <MapPin className="w-4 h-4 text-[#c7ff35]" />
              <span>{personalInfo.location}</span>
            </div>
            <p className="text-[#969696]">
              Local Time: <span className="text-[#f2f0ea]">{time || "PKT UTC+5"}</span>
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="w-2 h-2 rounded-full bg-[#c7ff35] animate-pulse" />
              <span className="text-[#c7ff35]">Open for remote & client roles</span>
            </div>
          </div>

          {/* Col 3: Navigation quick jump */}
          <div className="space-y-3">
            <span className="text-[#969696] uppercase tracking-wider block">// NAVIGATION</span>
            <ul className="space-y-2 text-[#969696]">
              <li>
                <a href="/#work" className="hover:text-[#c7ff35] transition-colors">01 Selected Work</a>
              </li>
              <li>
                <a href="/#manifesto" className="hover:text-[#c7ff35] transition-colors">02 Manifesto</a>
              </li>
              <li>
                <a href="/#expertise" className="hover:text-[#c7ff35] transition-colors">03 Core Expertise</a>
              </li>
              <li>
                <a href="/#tech" className="hover:text-[#c7ff35] transition-colors">04 Tech Arsenal</a>
              </li>
              <li>
                <a href="/#about" className="hover:text-[#c7ff35] transition-colors">05 About & Education</a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-[#c7ff35] transition-colors">06 Contact</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Social & Direct */}
          <div className="space-y-3">
            <span className="text-[#969696] uppercase tracking-wider block">// CONNECT DIRECT</span>
            <div className="flex flex-col space-y-2.5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-[#f2f0ea] hover:text-[#c7ff35] transition-colors"
                data-cursor="pointer"
              >
                <Mail className="w-4 h-4 text-[#c7ff35]" />
                <span>{personalInfo.email}</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[#f2f0ea] hover:text-[#c7ff35] transition-colors"
                data-cursor="pointer"
              >
                <LinkedinIcon className="w-4 h-4 text-[#c7ff35]" />
                <span>linkedin.com/in/m-faizan-dev</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[#969696] hover:text-[#c7ff35] transition-colors"
                data-cursor="pointer"
              >
                <GithubIcon className="w-4 h-4" />
                <span>github.com/Faizanhassan47</span>
              </a>
              <div className="flex items-center gap-2 text-[#969696] pt-1">
                <Phone className="w-3.5 h-3.5 text-[#6c8cff]" />
                <span>{personalInfo.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#969696]">
          <div>
            <span>&copy; {new Date().getFullYear()} MUHAMMAD FAIZAN. ALL RIGHTS RESERVED.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-[#c7ff35] text-[#f2f0ea] hover:text-[#c7ff35] transition-all"
            data-cursor="pointer"
            aria-label="Scroll back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}


