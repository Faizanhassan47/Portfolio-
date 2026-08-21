import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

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
    <main className="min-h-screen bg-[#090909] text-[#F1EFE8] pt-32 pb-32 overflow-hidden">
      
      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-sans text-[#92928D] hover:text-[#FF4D1C] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO WORK</span>
        </Link>
      </div>

      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 md:mb-24">
        <div className="flex items-center gap-4 text-sm font-mono text-[#FF4D1C] mb-6">
          <span>{project.number}</span>
          <span>—</span>
          <span>{project.year}</span>
        </div>
        
        <h1 className="text-[3rem] sm:text-[4.5rem] md:text-[6rem] leading-[0.95] font-grotesk font-bold tracking-tight mb-8">
          {project.title}
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 pt-8 border-t border-white/10">
          <div className="md:col-span-8 lg:col-span-9">
            <p className="text-xl md:text-2xl font-serif-italic text-[#92928D] max-w-3xl">
              {project.tagline}
            </p>
          </div>
          
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-6 font-sans">
            <div>
              <span className="text-xs font-mono text-[#92928D] block mb-1 uppercase">Category</span>
              <span className="text-[#F1EFE8]">{project.category}</span>
            </div>
            <div>
              <span className="text-xs font-mono text-[#92928D] block mb-1 uppercase">Role</span>
              <span className="text-[#F1EFE8]">{project.role}</span>
            </div>
            <div>
              <span className="text-xs font-mono text-[#92928D] block mb-1 uppercase">Tech Stack</span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0,4).map(tech => (
                  <span key={tech} className="text-[#F1EFE8] text-sm">{tech}{tech !== project.technologies[project.technologies.length-1] && ","}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Visual (Placeholder for real screenshots) */}
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 mb-24 md:mb-32">
        <div className="w-full aspect-[16/9] md:aspect-[21/9] bg-[#111111] border border-white/10 flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[#FF4D1C]/5" />
           <div className="text-center">
             <span className="font-grotesk font-bold text-4xl text-white/10">HERO VISUAL / SCREENSHOT</span>
           </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-6 sm:px-8 space-y-24 md:space-y-32">
        
        <section className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 items-start">
          <h2 className="text-2xl font-grotesk font-bold text-[#F1EFE8]">Overview</h2>
          <div className="text-lg text-[#92928D] font-sans leading-relaxed">
            <p>{project.overview}</p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 items-start">
          <h2 className="text-2xl font-grotesk font-bold text-[#F1EFE8]">Business Problem</h2>
          <div className="text-lg text-[#92928D] font-sans leading-relaxed">
            <p>{project.challenge}</p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 items-start">
          <h2 className="text-2xl font-grotesk font-bold text-[#F1EFE8]">Development Approach</h2>
          <div className="text-lg text-[#92928D] font-sans leading-relaxed">
            <p>{project.approach}</p>
          </div>
        </section>

        {/* Real Screenshot Placeholder */}
        <section className="w-full aspect-video bg-[#111111] border border-white/10 flex items-center justify-center -mx-6 sm:mx-0 w-[calc(100%+3rem)] sm:w-full">
           <span className="font-mono text-sm text-[#92928D]">INTERFACE DETAIL</span>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 items-start">
          <h2 className="text-2xl font-grotesk font-bold text-[#F1EFE8]">Architecture & Features</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-mono text-[#FF4D1C] uppercase mb-4">Key Features</h3>
              <ul className="list-none space-y-3">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 text-lg text-[#92928D] font-sans">
                    <span className="text-[#F1EFE8]">—</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 items-start">
          <h2 className="text-2xl font-grotesk font-bold text-[#F1EFE8]">Outcome</h2>
          <div className="text-lg text-[#92928D] font-sans leading-relaxed">
            <p className="text-[#F1EFE8] font-serif-italic text-2xl mb-4">{project.highlight}</p>
            <p>{project.results}</p>
          </div>
        </section>

      </article>

      {/* Next Project */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-32 md:mt-48 pt-16 border-t border-white/10">
        <Link href={`/work/${nextProject.slug}`} className="group block">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="text-xs font-mono text-[#92928D] uppercase block mb-4">NEXT PROJECT</span>
              <h3 className="text-[2.5rem] sm:text-[4rem] font-grotesk font-bold text-[#F1EFE8] group-hover:text-[#FF4D1C] transition-colors leading-[1.1]">
                {nextProject.title}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#FF4D1C] group-hover:bg-[#FF4D1C] transition-colors">
              <ArrowRight className="w-5 h-5 text-[#F1EFE8] group-hover:text-[#090909]" />
            </div>
          </div>
        </Link>
      </div>

    </main>
  );
}
