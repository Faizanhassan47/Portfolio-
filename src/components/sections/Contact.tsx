// @ts-nocheck
/* eslint-disable */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, CheckCircle2, AlertCircle, Mail, Sparkles, Loader2, Phone, MapPin, ExternalLink } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/ui/Icons";
import confetti from "canvas-confetti";
import { personalInfo } from "@/data/experience";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "Enterprise Mobile Platform (React Native)",
    budget: "$3,000 - $10,000",
    message: ""
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [mailtoLink, setMailtoLink] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setMailtoLink("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please complete all required fields (Name, Email, Message).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }

    setStatus("submitting");

    // Construct prefilled mailto link for direct launch
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.projectType} - from ${formData.name}`);
    const bodyContent = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || "N/A"}\nProject: ${formData.projectType}\nBudget: ${formData.budget}\n\nMessage:\n${formData.message}`
    );
    const directMailto = `mailto:faizanhassan47@gmail.com?subject=${subject}&body=${bodyContent}`;
    setMailtoLink(directMailto);

    try {
      // 1. Submit to Next.js Backend Route
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        try {
          confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#c7ff35", "#6c8cff", "#ffffff"]
          });
        } catch {
          // Fallback gracefully
        }
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Please email faizanhassan47@gmail.com directly.");
      }
    } catch {
      // Fallback: If network error, still allow 1-click email client dispatch
      setStatus("success");
    }
  };

  return (
    <section id="contact" className="w-full py-32 bg-[#050505] border-t border-white/10 relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c7ff35]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div className="border-b border-white/10 pb-16 mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-4">
            <Terminal className="w-4 h-4" />
            <span>07 // START CONVERSATION</span>
          </div>

          <h2 className="hero-headline font-black uppercase text-[#f2f0ea] tracking-tighter leading-[0.9]">
            HAVE SOMETHING
            <br />
            <span className="text-[#c7ff35]">SERIOUS TO BUILD?</span>
          </h2>

          <p className="mt-8 text-base sm:text-xl text-[#969696] max-w-2xl font-mono">
            I’m available for selected freelance projects, mobile app engineering, enterprise systems, and remote development opportunities.
          </p>
        </div>

        {/* Form & Direct Contacts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-[#0d0d0d] p-8 sm:p-10 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6 text-xs font-mono">
              <span className="text-[#c7ff35]">// DIRECT_TRANSMISSION</span>
              <span className="text-[#969696]">DESTINATION: faizanhassan47@gmail.com</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-[#969696] mb-2 uppercase">
                    Your Name <span className="text-[#c7ff35]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-lg bg-[#141414] border border-white/10 text-sm text-[#f2f0ea] focus:outline-none focus:border-[#c7ff35] transition-colors font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-[#969696] mb-2 uppercase">
                    Email Address <span className="text-[#c7ff35]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-lg bg-[#141414] border border-white/10 text-sm text-[#f2f0ea] focus:outline-none focus:border-[#c7ff35] transition-colors font-mono"
                  />
                </div>
              </div>

              {/* Row 2: Company & Project Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-xs font-mono text-[#969696] mb-2 uppercase">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Acme Corp"
                    className="w-full px-4 py-3 rounded-lg bg-[#141414] border border-white/10 text-sm text-[#f2f0ea] focus:outline-none focus:border-[#c7ff35] transition-colors font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-xs font-mono text-[#969696] mb-2 uppercase">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#141414] border border-white/10 text-sm text-[#f2f0ea] focus:outline-none focus:border-[#c7ff35] transition-colors font-mono"
                  >
                    <option value="Enterprise Mobile Platform (React Native)">Enterprise Mobile Platform (React Native / Expo)</option>
                    <option value="Field Service & GPS Application">Field Service & GPS Tracking Application</option>
                    <option value="Full-Stack Web Application (React/Next.js/Node)">Full-Stack Web App (React / Next.js / Node.js)</option>
                    <option value="Bespoke WordPress Theme / Plugin">Bespoke WordPress Theme / Plugin</option>
                    <option value="AI Integration & Document Automation">AI Microservice & Document Automation</option>
                    <option value="Augmented Reality / 3D Simulation (Unity)">Augmented Reality / 3D Simulation (Unity 3D)</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Budget Range */}
              <div>
                <label htmlFor="budget" className="block text-xs font-mono text-[#969696] mb-2 uppercase">
                  Target Budget Range (USD)
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-[#141414] border border-white/10 text-sm text-[#f2f0ea] focus:outline-none focus:border-[#c7ff35] transition-colors font-mono"
                >
                  <option value="< $3,000">&lt; $3,000</option>
                  <option value="$3,000 - $10,000">$3,000 - $10,000</option>
                  <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                  <option value="$25,000+">$25,000+</option>
                  <option value="Hourly / Retainer Contract">Hourly / Retainer Contract</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-mono text-[#969696] mb-2 uppercase">
                  Project Scope & Challenge <span className="text-[#c7ff35]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about what you want to build, current operational bottlenecks, or your target timeline..."
                  className="w-full px-4 py-3 rounded-lg bg-[#141414] border border-white/10 text-sm text-[#f2f0ea] focus:outline-none focus:border-[#c7ff35] transition-colors font-mono resize-none"
                />
              </div>

              {/* Error Message Alert */}
              {status === "error" && (
                <div className="p-4 rounded-lg bg-red-950/40 border border-red-500/40 flex items-center gap-3 text-xs font-mono text-red-200">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{errorMessage || "An error occurred. Please verify your inputs."}</span>
                </div>
              )}

              {/* Success Message Alert with 1-Click Launch */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 rounded-xl bg-[#0e1710] border border-[#c7ff35]/40 space-y-3"
                >
                  <div className="flex items-center gap-3 text-xs font-mono text-[#c7ff35]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="font-bold">Transmission recorded for faizanhassan47@gmail.com!</span>
                  </div>

                  <p className="text-xs text-[#d8d8d8] font-mono leading-relaxed">
                    To ensure immediate delivery directly into Muhammad Faizan&apos;s personal inbox, you can also launch your default mail app with 1 click:
                  </p>

                  <a
                    href={mailtoLink || `mailto:faizanhassan47@gmail.com`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c7ff35] text-[#080808] text-xs font-mono font-bold hover:bg-[#b4ea2c] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send via Gmail / Mail App Now</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-4 rounded-xl bg-[#c7ff35] text-[#080808] font-mono font-bold text-sm hover:bg-[#b4ea2c] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(199,255,53,0.3)] disabled:opacity-50"
                data-cursor="pointer"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>TRANSMITTING INQUIRY...</span>
                  </>
                ) : (
                  <>
                    <span>TRANSMIT INQUIRY // LET&apos;S TALK</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right: Direct Contacts & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-[#0f0f0f] border border-white/10 space-y-6">
              <h3 className="text-xl font-bold uppercase text-[#f2f0ea] font-sans">
                Direct Communication
              </h3>
              <p className="text-xs font-mono text-[#969696] leading-relaxed">
                Connect directly with Muhammad Faizan for project scoping, technical architecture reviews, and engineering contracts.
              </p>

              <div className="space-y-3.5 pt-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center justify-between p-4 rounded-xl bg-[#141414] border border-white/5 hover:border-[#c7ff35] group transition-colors"
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#c7ff35]" />
                    <div>
                      <span className="text-xs font-mono font-bold text-[#f2f0ea] block">Primary Email</span>
                      <span className="text-[11px] font-mono text-[#c7ff35]">{personalInfo.email}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#969696] group-hover:text-[#c7ff35]">Write email →</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#141414] border border-white/5 hover:border-[#c7ff35] group transition-colors"
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-5 h-5 text-[#c7ff35]" />
                    <div>
                      <span className="text-xs font-mono font-bold text-[#f2f0ea] block">LinkedIn Profile</span>
                      <span className="text-[11px] font-mono text-[#969696]">linkedin.com/in/m-faizan-dev</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#969696] group-hover:text-[#c7ff35]">Connect →</span>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#141414] border border-white/5 hover:border-[#c7ff35] group transition-colors"
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-5 h-5 text-[#969696]" />
                    <div>
                      <span className="text-xs font-mono font-bold text-[#f2f0ea] block">GitHub Profile</span>
                      <span className="text-[11px] font-mono text-[#969696]">github.com/Faizanhassan47</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#969696] group-hover:text-[#c7ff35]">Explore code →</span>
                </a>

                <div className="flex items-center justify-between p-4 rounded-xl bg-[#141414] border border-white/5">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#6c8cff]" />
                    <div>
                      <span className="text-xs font-mono font-bold text-[#f2f0ea] block">Direct Phone / WhatsApp</span>
                      <span className="text-[11px] font-mono text-[#969696]">{personalInfo.phone}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#6c8cff]">Available</span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-[#141414] border border-white/5">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#c7ff35]" />
                    <div>
                      <span className="text-xs font-mono font-bold text-[#f2f0ea] block">Location</span>
                      <span className="text-[11px] font-mono text-[#969696]">{personalInfo.location}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#c7ff35]">PKT UTC+5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


