"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { MagneticButton } from "../ui/MagneticButton";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
          scrolled
            ? "py-4 bg-[#090909]/80 backdrop-blur-md"
            : "py-8 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            className="text-[#F1EFE8] font-grotesk font-bold text-lg tracking-tight hover:text-[#FF4D1C] transition-colors"
            data-cursor="pointer"
          >
            MF.
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-medium">
            <a
              href="#work"
              className="text-[#92928D] hover:text-[#F1EFE8] transition-colors"
              data-cursor="pointer"
            >
              Work
            </a>
            <a
              href="#about"
              className="text-[#92928D] hover:text-[#F1EFE8] transition-colors"
              data-cursor="pointer"
            >
              About
            </a>
            <a
              href="#lab"
              className="text-[#92928D] hover:text-[#F1EFE8] transition-colors"
              data-cursor="pointer"
            >
              Lab
            </a>
            <a
              href="#expertise"
              className="text-[#92928D] hover:text-[#F1EFE8] transition-colors"
              data-cursor="pointer"
            >
              Expertise
            </a>
            <a
              href="#contact"
              className="text-[#92928D] hover:text-[#F1EFE8] transition-colors"
              data-cursor="pointer"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-[#F1EFE8] hover:text-[#FF4D1C] transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
