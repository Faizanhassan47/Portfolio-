// @ts-nocheck
/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import { Terminal, Globe, Mail, CheckCircle2, GraduationCap, Briefcase, Phone, ExternalLink } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/ui/Icons";
import { personalInfo, experienceTimeline, educationInfo, clientWebProjects } from "@/data/experience";
import { MagneticButton } from "../ui/MagneticButton";

export function About() {
  return (
    <section id="about" className="w-full py-32 bg-[#080808] border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-20 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-3">
              <Terminal className="w-4 h-4" />
              <span>06 // PROFILE, EDUCATION & BACKGROUND</span>
            </div>
            <h2 className="section-headline font-black uppercase text-[#f2f0ea] tracking-tight">
              BUILDING WHERE
              <br />
              <span className="text-[#969696]">TECHNOLOGY MEETS BUSINESS.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton as="a" href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              <span className="px-5 py-2.5 rounded-full bg-[#171717] border border-white/15 text-xs font-mono text-[#f2f0ea] hover:border-[#c7ff35] hover:text-[#c7ff35] transition-all flex items-center gap-2">
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </span>
            </MagneticButton>

            <MagneticButton as="a" href={personalInfo.github} target="_blank" rel="noreferrer">
              <span className="px-5 py-2.5 rounded-full bg-[#171717] border border-white/15 text-xs font-mono text-[#f2f0ea] hover:border-[#c7ff35] hover:text-[#c7ff35] transition-all flex items-center gap-2">
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </span>
            </MagneticButton>

            <MagneticButton as="a" href="#contact">
              <span className="px-5 py-2.5 rounded-full bg-[#c7ff35] text-[#080808] text-xs font-mono font-bold hover:bg-[#b4ea2c] transition-all flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                <span>Get In Touch</span>
              </span>
            </MagneticButton>
          </div>
        </div>

        {/* Narrative & Human Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          {/* Left: Narrative text */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#d4d4d4] leading-relaxed">
            <p className="text-xl sm:text-2xl text-[#f2f0ea] font-medium leading-snug">
              I’m Muhammad Faizan—an innovative Mobile & Web Application Developer specializing in React Native, Expo, Full-Stack JavaScript (Node.js, Express, MongoDB), and WordPress Development.
            </p>

            <p>
              I possess proven expertise in architecting complex enterprise platforms, real-time GPS tracking systems, background services, and offline-first mobile applications. Skilled in developing intuitive UI/UX, integrating AI microservices (such as Google Gemini AI), building cross-platform apps for iOS/Android, and modernizing business operations through automated web and mobile technology stacks.
            </p>

            <p className="text-[#969696] text-base">
              Behind every interface, API, and database query is a real person trying to solve a meaningful problem. I care deeply about clean architecture, reliable databases, usable workflows, and software that continues to perform after launch without breaking.
            </p>

            <div className="p-6 rounded-xl bg-[#121212] border border-white/10 font-mono text-xs text-[#969696] space-y-2">
              <div className="text-[#c7ff35] font-bold uppercase tracking-wider mb-1">
                // VERIFIED CONTACT DETAILS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[#d4d4d4]">
                <div>• Primary Email: {personalInfo.email}</div>
                <div>• Direct Phone: {personalInfo.phone}</div>
                <div>• Location: {personalInfo.location}</div>
                <div>• Timezone: {personalInfo.timezone}</div>
              </div>
            </div>
          </div>

          {/* Right: Education & Core Strengths Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Card */}
            <div className="rounded-xl bg-[#141414] border border-white/10 p-8 space-y-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-lg bg-[#c7ff35]/10 border border-[#c7ff35]/30 flex items-center justify-center text-[#c7ff35]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#f2f0ea] uppercase font-sans">
                    {educationInfo.degree}
                  </h4>
                  <span className="text-xs font-mono text-[#969696]">
                    {educationInfo.institution}, {educationInfo.location} ({educationInfo.period})
                  </span>
                </div>
              </div>

              {educationInfo.leadership && (
                <div className="text-xs font-mono text-[#c7ff35] bg-[#c7ff35]/5 p-3 rounded-lg border border-[#c7ff35]/20">
                  Leadership: {educationInfo.leadership}
                </div>
              )}

              <div className="space-y-3 text-xs font-mono text-[#d4d4d4] pt-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c7ff35] shrink-0 mt-0.5" />
                  <span>React Native, Expo SDK (54–56), EAS Updates & Native Modules.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c7ff35] shrink-0 mt-0.5" />
                  <span>Full-Stack JS: React.js, Vite, Next.js, Node.js, Express, MongoDB.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c7ff35] shrink-0 mt-0.5" />
                  <span>Real-time GPS tracking, Socket.IO channels & background workers.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c7ff35] shrink-0 mt-0.5" />
                  <span>Bespoke WordPress theme/plugin engineering & WooCommerce portals.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Experience Timeline */}
        <div className="pt-12 border-t border-white/10 mb-20">
          <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-12">
            <Briefcase className="w-4 h-4" />
            <span>PROFESSIONAL EXPERIENCE TIMELINE</span>
          </div>

          <div className="space-y-8">
            {experienceTimeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-8 rounded-xl bg-[#0f0f0f] border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="px-3 py-1 rounded text-xs font-mono bg-[#c7ff35]/10 text-[#c7ff35] border border-[#c7ff35]/20 font-bold inline-block">
                    {item.period}
                  </span>
                  <h3 className="text-xl font-bold text-[#f2f0ea] uppercase font-sans">
                    {item.role}
                  </h3>
                  <p className="text-xs font-mono text-[#969696]">
                    {item.organization} // {item.location}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <p className="text-sm text-[#d4d4d4] leading-relaxed font-sans">
                    {item.description}
                  </p>

                  <ul className="space-y-2 text-xs font-mono text-[#969696]">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#c7ff35]">›</span>
                        <span className="text-[#d8d8d8]">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/5 border border-white/10 text-[#969696]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Client Web & WordPress Projects Grid */}
        <div className="pt-12 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] tracking-widest uppercase mb-8">
            <Globe className="w-4 h-4" />
            <span>WORDPRESS & CLIENT WEB PORTFOLIO</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {clientWebProjects.map((proj, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#0f0f0f] border border-white/5 hover:border-[#c7ff35]/30 transition-colors"
              >
                <span className="text-sm font-bold text-[#f2f0ea] font-mono block mb-1">
                  {proj.name}
                </span>
                <span className="text-xs text-[#969696] font-sans block">
                  {proj.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


