"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import { X, ArrowUpRight, Globe, Mail } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/ui/Icons";
import { personalInfo } from "@/data/experience";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pakistanTime: string;
}

const navLinks = [
  { num: "01", label: "Selected Work", href: "/#work" },
  { num: "02", label: "Manifesto & Philosophy", href: "/#manifesto" },
  { num: "03", label: "Core Expertise", href: "/#expertise" },
  { num: "04", label: "Tech Arsenal", href: "/#tech" },
  { num: "05", label: "Process & System", href: "/#process" },
  { num: "06", label: "About & Journey", href: "/#about" },
  { num: "07", label: "Start A Project", href: "/#contact" },
];

const containerVariants: Variants = {
  closed: {
    opacity: 0,
    y: "-100%",
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] }
  },
  open: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], staggerChildren: 0.08, delayChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  closed: { opacity: 0, y: 30 },
  open: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export function MobileMenu({ isOpen, onClose, pakistanTime }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={containerVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="fixed inset-0 z-[80] bg-[#080808] text-[#f2f0ea] flex flex-col justify-between p-6 sm:p-10 md:p-14 overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold font-sans tracking-tight">
                MF<span className="text-[#c7ff35]">.</span>
              </span>
              <span className="text-xs font-mono text-[#969696] hidden sm:inline-block">
                // FULL-STACK DEVELOPER
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-[#f2f0ea] hover:text-[#c7ff35] hover:border-[#c7ff35]/40 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav List */}
          <div className="py-8 flex flex-col space-y-4 sm:space-y-6 my-auto">
            {navLinks.map((item) => (
              <motion.div key={item.num} variants={itemVariants}>
                <a
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-baseline justify-between py-2 border-b border-white/5 text-2xl sm:text-4xl font-bold font-sans tracking-tight hover:text-[#c7ff35] transition-colors"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="text-xs sm:text-sm font-mono text-[#969696] group-hover:text-[#c7ff35] transition-colors">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#969696] group-hover:text-[#c7ff35] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>

          {/* Footer Info */}
          <motion.div variants={itemVariants} className="pt-6 border-t border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#969696]">
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#c7ff35]" />
                <span>PKT: {pakistanTime || "KARACHI, PAKISTAN"}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#c7ff35] animate-pulse" />
                <span className="text-[#f2f0ea]">AVAILABLE FOR SELECT WORK</span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-[#c7ff35] hover:text-[#c7ff35] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-[#c7ff35] hover:text-[#c7ff35] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-[#c7ff35] hover:text-[#c7ff35] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
