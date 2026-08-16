"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Clock } from "lucide-react";
import { formatPakistanTime } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { MagneticButton } from "../ui/MagneticButton";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [pakistanTime, setPakistanTime] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Clock updater
    setPakistanTime(formatPakistanTime());
    const clockInterval = setInterval(() => {
      setPakistanTime(formatPakistanTime());
    }, 1000);

    // Scroll updater
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearInterval(clockInterval);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#080808]/85 backdrop-blur-md border-b border-white/10 shadow-2xl"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Brand Monogram */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-inherit no-underline"
            data-cursor="pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#171717] border border-white/15 flex items-center justify-center font-bold text-sm font-sans tracking-tight text-[#f2f0ea] group-hover:border-[#c7ff35] group-hover:text-[#c7ff35] transition-all">
              MF
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold tracking-tight uppercase text-[#f2f0ea] group-hover:text-[#c7ff35] transition-colors">
                Muhammad Faizan
              </span>
              <span className="text-[10px] font-mono text-[#969696] tracking-wider">
                Full-Stack Dev
              </span>
            </div>
          </Link>

          {/* Center Status: Availability & Live Time (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 px-4 py-1.5 rounded-full bg-[#171717]/80 border border-white/10 text-[11px] font-mono text-[#969696]">
            {/* Availability indicator */}
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c7ff35] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c7ff35]" />
              </span>
              <span className="text-[#f2f0ea]">status: available</span>
            </div>

            <span className="text-white/20">|</span>

            {/* Pakistan Local Time */}
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-[#c7ff35]" />
              <span>PKT {pakistanTime || "00:00:00"}</span>
            </div>
          </div>

          {/* Right Navigation: Desktop links & Contact CTA */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider">
            <nav className="flex items-center gap-6 text-[#969696]">
              <a
                href="/#work"
                className="hover:text-[#c7ff35] transition-colors group flex items-center gap-1.5"
                data-cursor="pointer"
              >
                <span className="text-[10px] text-[#666666] group-hover:text-[#c7ff35]">01</span>
                <span>Work</span>
              </a>
              <a
                href="/#about"
                className="hover:text-[#c7ff35] transition-colors group flex items-center gap-1.5"
                data-cursor="pointer"
              >
                <span className="text-[10px] text-[#666666] group-hover:text-[#c7ff35]">02</span>
                <span>About</span>
              </a>
              <a
                href="/#expertise"
                className="hover:text-[#c7ff35] transition-colors group flex items-center gap-1.5"
                data-cursor="pointer"
              >
                <span className="text-[10px] text-[#666666] group-hover:text-[#c7ff35]">03</span>
                <span>Expertise</span>
              </a>
              <a
                href="/#contact"
                className="hover:text-[#c7ff35] transition-colors group flex items-center gap-1.5"
                data-cursor="pointer"
              >
                <span className="text-[10px] text-[#666666] group-hover:text-[#c7ff35]">04</span>
                <span>Contact</span>
              </a>
            </nav>

            {/* Quick Action Button */}
            <MagneticButton as="a" href="/#contact" strength={20}>
              <span className="px-4 py-2 rounded-full bg-[#c7ff35] text-[#080808] font-bold text-xs hover:bg-[#b4ea2c] transition-all shadow-[0_0_15px_rgba(199,255,53,0.25)]">
                Let&apos;s Talk
              </span>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2.5 rounded-lg bg-[#171717] border border-white/10 text-[#f2f0ea] hover:border-[#c7ff35] hover:text-[#c7ff35] transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        pakistanTime={pakistanTime}
      />
    </>
  );
}
