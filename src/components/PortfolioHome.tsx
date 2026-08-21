// @ts-nocheck
/* eslint-disable */
"use client";

import { Preloader } from "@/components/ui/Preloader";
import { personalInfo, experienceTimeline } from "@/data/experience";
import { projects } from "@/data/projects";

const projectVisuals = ["dome", "matrix", "warehouse", "signal", "ayat", "books"];
const technologies = ["React", "Next.js", "React Native", "Expo", "Node.js", "Express", "SQL Server", "MongoDB", "WordPress", "PHP"];
const expertise = [
  ["01", "Web platforms", "React and Next.js applications connected to secure APIs and reliable databases."],
  ["02", "Mobile applications", "React Native and Expo products for iOS and Android, including real operational workflows."],
  ["03", "Enterprise systems", "Dashboards, permissions, reporting and integrations for complicated business operations."],
  ["04", "Warehouse solutions", "Digital workflows for inventory, GRN, document processing and approvals."],
  ["05", "WordPress development", "Custom themes, WooCommerce experiences and tailored PHP plugins."],
];

function Eyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span />{children}</div>; }

export function PortfolioHome() {
  return <>
    <Preloader />
    <main>
      <section className="hero" id="top">
        <div className="hero-orbit" aria-hidden="true"><span>MF</span><i /></div>
        <Eyebrow>MUHAMMAD FAIZAN — PORTFOLIO ’26</Eyebrow>
        <h1>I BUILD<br /><em>digital products</em><br />that make work<br /><span>feel simple.</span></h1>
        <div className="hero-foot"><p>I’m Muhammad Faizan, a full-stack and mobile developer building web platforms, React Native applications and enterprise systems for real business operations.</p><div className="hero-meta"><span>Based in Pakistan</span><span>Working worldwide</span><span>Available for selected projects</span></div></div>
        <a className="scroll-cue" href="#manifesto"><span>Scroll to explore</span><i /></a>
      </section>

      <section className="manifesto section-pad" id="manifesto"><Eyebrow>02 / MANIFESTO</Eyebrow><div className="manifesto-copy"><h2>Complex behind<br /><em>the scenes.</em><br />Simple where<br /><span>it matters.</span></h2><p>I enjoy working on products where the problem is more important than the technology. Sometimes that means building a mobile application, sometimes an enterprise dashboard, and sometimes connecting several complicated systems behind one simple interface.</p></div><div className="side-note">// understand first<br />// then make it useful</div></section>

      <section className="work section-pad" id="work"><div className="section-heading"><div><Eyebrow>03 / SELECTED WORK</Eyebrow><h2>A few things<br /><em>I’ve built.</em></h2></div><p>Enterprise systems, mobile tools and quieter products made for people doing real work.</p></div><div className="project-list">{projects.slice(0, 6).map((project, index) => <a className={`project project-${projectVisuals[index]}`} href={`/work/${project.slug}`} key={project.id}><div className="project-art"><div className="art-chrome"><span>MF / {project.number}</span><span>view project ↗</span></div><div className="art-core"><b>{index === 0 ? "DOME" : index === 1 ? "MATRIX" : index === 2 ? "GRN" : index === 3 ? "SIGNAL" : index === 4 ? "AYAT" : "CITI"}</b><i /></div><div className="art-caption">{project.category.split(" /")[0]}</div></div><div className="project-info"><div><span className="project-number">{project.number}</span><h3>{project.title.split(" —")[0].split(" â")[0]}</h3></div><div className="project-detail"><span>{project.category.split(" /")[0]}</span><span>{project.year}</span><span className="project-arrow">↗</span></div></div></a>)}</div></section>

      <section className="lab section-pad" id="lab"><Eyebrow>04 / DEVELOPER LAB</Eyebrow><h2>Inside my<br /><em>developer lab.</em></h2><div className="lab-grid"><article className="lab-card lab-person"><span className="portrait">MF</span><div><strong>Muhammad Faizan</strong><small>Full-Stack & Mobile Developer</small><small>Islamabad, Pakistan</small></div></article><article className="lab-card lab-focus"><small>Currently focused on</small><strong>Enterprise apps<br />that stay understandable.</strong><span>React Native · SAP workflows · warehouse automation</span></article><article className="lab-card lab-stack"><small>Tools I reach for</small><div>{technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></article><article className="lab-card lab-philosophy"><span>“</span><strong>Understand the problem before choosing the technology.</strong><small>still learning, still building</small></article><article className="lab-card lab-status"><small>Availability</small><strong><i /> Open for selected freelance & remote work</strong><a href="#contact">Let’s talk ↗</a></article></div></section>

      <section className="about section-pad" id="about"><div className="about-intro"><Eyebrow>05 / ABOUT</Eyebrow><h2>A developer who<br />likes the <em>difficult</em><br />parts.</h2></div><div className="about-copy"><p className="lead">I’m Muhammad Faizan, a full-stack developer based in Pakistan. I build web applications, mobile products and enterprise systems using React, React Native, Node.js and modern database technologies.</p><p>I’m especially interested in projects involving real operational challenges — permissions, reporting, offline workflows, system integrations and complicated business processes.</p><p>I care about reliable code, understandable interfaces and products that continue improving after the first version is shipped.</p><div className="timeline">{experienceTimeline.slice(0, 3).map((item) => <div key={item.organization}><span>{item.period}</span><strong>{item.role}</strong><small>{item.organization} · {item.location}</small></div>)}</div></div></section>

      <section className="expertise section-pad" id="expertise"><Eyebrow>06 / EXPERTISE</Eyebrow><h2>What I’m good<br /><em>at making.</em></h2><div className="expertise-list">{expertise.map(([number, title, description]) => <div className="expertise-row" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p><b>↗</b></div>)}</div></section>

      <section className="process section-pad"><Eyebrow>07 / PROCESS</Eyebrow><div className="process-line"><span>Understand<br />the problem</span><i>→</i><span>Shape<br />the system</span><i>→</i><span>Build<br />the product</span><i>→</i><span>Improve<br />the result</span></div><p>Every project starts with understanding what needs to work better. The technology follows.</p></section>

      <section className="contact section-pad" id="contact"><Eyebrow>08 / CONTACT</Eyebrow><h2>Have something<br /><em>interesting</em><br />to build?</h2><p>Tell me about the problem, the product or even the unfinished idea. We can start from there.</p><a className="contact-link" href={`mailto:${personalInfo.email}`}>Start a conversation <span>↗</span></a><div className="contact-meta"><span>{personalInfo.email}</span><a href={personalInfo.linkedin}>LinkedIn</a><a href={personalInfo.github}>GitHub</a><span>Pakistan · PKT</span></div></section>
    </main>
  </>;
}


