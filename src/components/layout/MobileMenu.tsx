"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import Link from "next/link";
import { X, ArrowUpRight, Mail } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/ui/Icons";
import { personalInfo } from "@/data/experience";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { num: "01", label: "Work", href: "/#work" },
  { num: "02", label: "About", href: "/#about" },
  { num: "03", label: "Lab", href: "/#lab" },
  { num: "04", label: "Expertise", href: "/#expertise" },
  { num: "05", label: "Contact", href: "/#contact" },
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

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={containerVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="fixed inset-0 z-[80] bg-[#090909] text-[#F1EFE8] flex flex-col justify-between p-6 sm:p-10 md:p-14 overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#F1EFE8]/10 pb-6">
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold font-grotesk tracking-tight">
                MF.
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-[#F1EFE8] hover:text-[#FF4D1C] hover:border-[#FF4D1C]/40 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav List */}
          <div className="py-8 flex flex-col space-y-4 sm:space-y-6 my-auto">
            {navLinks.map((item) => (
              <motion.div key={item.num} variants={itemVariants}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-baseline justify-between py-2 border-b border-white/5 text-3xl sm:text-4xl font-bold font-grotesk tracking-tight hover:text-[#FF4D1C] transition-colors"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="text-xs sm:text-sm font-mono text-[#92928D] group-hover:text-[#FF4D1C] transition-colors">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-[#92928D] group-hover:text-[#FF4D1C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Footer Info */}
          <motion.div variants={itemVariants} className="pt-6 border-t border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#92928D]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF4D1C] animate-pulse" />
                <span className="text-[#F1EFE8]">AVAILABLE FOR SELECT WORK</span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-[#FF4D1C] hover:text-[#FF4D1C] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-[#FF4D1C] hover:text-[#FF4D1C] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-[#FF4D1C] hover:text-[#FF4D1C] transition-colors"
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
