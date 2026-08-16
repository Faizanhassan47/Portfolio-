import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Server, Database, Sparkles, Terminal, Code, Cpu } from "lucide-react";
import { projects } from "@/data/projects";
import { CodeWindow } from "@/components/ui/CodeWindow";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Muhammad Faizan Case Study`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Muhammad Faizan`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-[#080808] text-[#f2f0ea] font-sans pt-32 pb-24">
      {/* Top Breadcrumb / Back Link */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-12">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#969696] hover:text-[#c7ff35] transition-colors"
          data-cursor="pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO SELECTED WORK</span>
        </Link>
      </div>

      {/* Case Study Header & Hero Section */}
      <article className="max-w-7xl mx-auto px-6 sm:px-8">
        <header className="border-b border-white/10 pb-16 mb-16">
          {/* Metadata Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#969696] mb-6">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded bg-[#c7ff35]/10 text-[#c7ff35] border border-[#c7ff35]/20 font-bold">
                {project.number}_CASE_STUDY
              </span>
              <span>{project.year}</span>
            </div>
            <span className="text-[#f2f0ea] font-medium uppercase tracking-wider">{project.role}</span>
          </div>

          <span className="text-xs sm:text-sm font-mono text-[#6c8cff] uppercase tracking-wider block mb-3">
            {project.category}
          </span>

          <h1 className="hero-headline font-black uppercase text-[#f2f0ea] tracking-tight mb-8">
            {project.title}
          </h1>

          <p className="text-xl sm:text-2xl text-[#c7ff35] font-mono leading-relaxed max-w-4xl">
            // {project.tagline}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10">
            {project.metrics.map((metric, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#111111] border border-white/5 font-mono">
                <span className="text-xs text-[#969696] block mb-1">{metric.label}</span>
                <span className="text-base sm:text-lg font-bold text-[#f2f0ea] block">{metric.value}</span>
              </div>
            ))}
          </div>
        </header>

        {/* Project Narrative Grid: Overview, Challenge, Approach */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20 border-b border-white/10">
          {/* Left Column: Overview & Approach */}
          <div className="lg:col-span-8 space-y-12">
            {/* Section 1: Overview */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] uppercase tracking-wider">
                <Terminal className="w-3.5 h-3.5" />
                <span>01 // SYSTEM OVERVIEW</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold uppercase text-[#f2f0ea]">
                The Problem Space & Purpose
              </h2>
              <p className="text-base sm:text-lg text-[#d4d4d4] leading-relaxed">
                {project.overview}
              </p>
            </section>

            {/* Section 2: Business Challenge */}
            <section className="space-y-4 p-8 rounded-2xl bg-[#121212] border border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-[#ff914d] uppercase tracking-wider">
                <span>02 // CORE BUSINESS & TECHNICAL CHALLENGE</span>
              </div>
              <h3 className="text-xl font-bold uppercase text-[#f2f0ea]">
                Operational Obstacles
              </h3>
              <p className="text-sm sm:text-base text-[#969696] leading-relaxed">
                {project.challenge}
              </p>
            </section>

            {/* Section 3: Engineering Approach */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5" />
                <span>03 // ARCHITECTURAL APPROACH</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold uppercase text-[#f2f0ea]">
                How I Engineered The Solution
              </h2>
              <p className="text-base sm:text-lg text-[#d4d4d4] leading-relaxed">
                {project.approach}
              </p>
            </section>

            {/* Section 4: Key Functionality Checklist */}
            <section className="space-y-6 pt-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#6c8cff] uppercase tracking-wider">
                <span>04 // SYSTEM CAPABILITIES & FEATURES</span>
              </div>
              <h3 className="text-xl font-bold uppercase text-[#f2f0ea]">
                Key Functional Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features.map((feature, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#0f0f0f] border border-white/5 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#c7ff35] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-mono text-[#d8d8d8] leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Code Window */}
            {project.codeSnippet && (
              <section className="space-y-4 pt-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] uppercase tracking-wider">
                  <Code className="w-3.5 h-3.5" />
                  <span>05 // PRODUCTION CODE SAMPLE</span>
                </div>
                <CodeWindow
                  filename={project.codeSnippet.filename}
                  language={project.codeSnippet.language}
                  code={project.codeSnippet.code}
                  badge="PRODUCTION LOGIC"
                />
              </section>
            )}

            {/* Section 6: Results & Impact */}
            <section className="p-8 rounded-2xl bg-[#0e1710] border border-[#c7ff35]/30 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#c7ff35] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>06 // OUTCOME & BUSINESS IMPACT</span>
              </div>
              <h3 className="text-xl font-bold uppercase text-[#f2f0ea]">
                Qualitative & Operational Results
              </h3>
              <p className="text-sm sm:text-base text-[#d8d8d8] leading-relaxed font-sans">
                {project.results}
              </p>
            </section>
          </div>

          {/* Right Column: Sticky Architecture Specs & Technology Stack */}
          <div className="lg:col-span-4 space-y-8">
            {/* Tech Stack List */}
            <div className="p-6 rounded-2xl bg-[#111111] border border-white/10 space-y-4">
              <span className="text-xs font-mono text-[#c7ff35] uppercase tracking-wider block">
                // FULL TECHNOLOGY STACK
              </span>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded text-xs font-mono bg-white/5 border border-white/10 text-[#f2f0ea]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Layered Architecture Breakdown */}
            <div className="p-6 rounded-2xl bg-[#111111] border border-white/10 space-y-6">
              <span className="text-xs font-mono text-[#c7ff35] uppercase tracking-wider block">
                // SYSTEM ARCHITECTURE LAYERS
              </span>

              {/* Frontend Layer */}
              <div className="space-y-2 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#f2f0ea]">
                  <Layers className="w-4 h-4 text-[#c7ff35]" />
                  <span className="font-bold uppercase">Presentation / UI</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.architecture.frontend.map((item, i) => (
                    <span key={i} className="text-[11px] font-mono text-[#969696] bg-white/5 px-2 py-0.5 rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend Layer */}
              <div className="space-y-2 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#f2f0ea]">
                  <Server className="w-4 h-4 text-[#6c8cff]" />
                  <span className="font-bold uppercase">Backend & Services</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.architecture.backend.map((item, i) => (
                    <span key={i} className="text-[11px] font-mono text-[#969696] bg-white/5 px-2 py-0.5 rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Database Layer */}
              <div className="space-y-2 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#f2f0ea]">
                  <Database className="w-4 h-4 text-[#c7ff35]" />
                  <span className="font-bold uppercase">Database & Storage</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.architecture.database.map((item, i) => (
                    <span key={i} className="text-[11px] font-mono text-[#969696] bg-white/5 px-2 py-0.5 rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Integrations Layer */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#f2f0ea]">
                  <Cpu className="w-4 h-4 text-[#6c8cff]" />
                  <span className="font-bold uppercase">Integrations & Protocols</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.architecture.integrations.map((item, i) => (
                    <span key={i} className="text-[11px] font-mono text-[#969696] bg-white/5 px-2 py-0.5 rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick CTA Card */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 space-y-4">
              <span className="text-xs font-mono text-[#c7ff35] uppercase tracking-wider block">
                // NEED A SIMILAR SYSTEM?
              </span>
              <p className="text-xs font-mono text-[#969696]">
                I can architect and implement tailored web platforms, mobile apps, or ERP workflows for your organization.
              </p>
              <a
                href="/#contact"
                className="block w-full py-3 text-center rounded-xl bg-[#c7ff35] text-[#080808] font-mono font-bold text-xs hover:bg-[#b4ea2c] transition-colors"
                data-cursor="pointer"
              >
                Discuss Your Requirements →
              </a>
            </div>
          </div>
        </div>

        {/* Next Project Navigator */}
        <div className="pt-16 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs font-mono text-[#969696] uppercase tracking-wider block mb-1">
              NEXT CASE STUDY ({nextProject.number}/06)
            </span>
            <Link
              href={`/work/${nextProject.slug}`}
              className="text-2xl sm:text-4xl font-extrabold uppercase text-[#f2f0ea] hover:text-[#c7ff35] transition-colors flex items-center gap-3 group"
              data-cursor="view"
              data-cursor-text="NEXT"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="w-6 h-6 text-[#969696] group-hover:text-[#c7ff35] group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <Link
            href="/#work"
            className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#f2f0ea] hover:border-[#c7ff35] hover:text-[#c7ff35] transition-colors"
            data-cursor="pointer"
          >
            ALL PROJECTS GRID
          </Link>
        </div>
      </article>
    </main>
  );
}
