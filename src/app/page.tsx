"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Mail, Phone } from "lucide-react";
import { contact, projects } from "@/lib/projects";
import { ProjectArtwork } from "@/components/project-artwork";

const skills = ["React.js", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Prisma", "REST APIs", "Python", "AI / LLM APIs"];

export default function Home() {
  return (
    <main>
      <nav className="nav container">
        <div className="brand-stack"><a className="brand" href="#home"><span className="brand-mark">A</span><span>ARPIT MISHRA</span></a><a className="nav-cta brand-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Get resume <ArrowUpRight size={14} /></a></div>
        <div className="nav-links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
        <div className="nav-actions"><a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={16} /></a></div>
      </nav>

      <section className="hero container" id="home">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>Building ideas<br />into <span className="gradient-text">real products.</span></motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>I&apos;m Arpit Mishra, a full stack developer creating thoughtful web applications, useful tools, and AI-powered experiences.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}><a className="button button-primary" href="#projects">Explore projects <ArrowRight size={17} /></a><a className="button button-ghost" href="#contact">Get in touch <ArrowUpRight size={16} /></a></motion.div>
          <div className="hero-socials"><a href={contact.github} target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub</a>{contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>}<span className="social-divider" /><span className="hero-location">Based in India</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="intro-strip container" id="about"><div className="section-kicker">01 / A LITTLE ABOUT ME</div><div className="intro-content"><h2>Curious by nature.<br /><span className="muted-heading">Developer by craft.</span></h2><div className="intro-text"><p>I enjoy taking ideas from a rough sketch to a working product. My focus is on building across the stack — from intuitive interfaces to reliable APIs and data models.</p><p>I&apos;m constantly learning, experimenting with new technologies, and looking for meaningful problems to solve.</p>{contact.email && <a className="text-link" href={`mailto:${contact.email}`}>Say hello <ArrowUpRight size={16} /></a>}</div></div></section>

      <section className="skills-section container" id="skills"><div className="section-heading"><div><div className="section-kicker">02 / MY TOOLKIT</div><h2>Technologies I <span className="gradient-text">work with.</span></h2></div><p>A growing toolkit for turning complex problems into simple, useful products.</p></div><div className="skills-grid">{skills.map((skill, i) => <motion.div className="skill-card glass" key={skill} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.035 }}><span className="skill-index">{String(i + 1).padStart(2, "0")}</span><span>{skill}</span><ArrowUpRight size={15} className="skill-arrow" /></motion.div>)}</div></section>

      <section className="projects-section container" id="projects"><div className="section-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Things I&apos;ve <span className="gradient-text">built.</span></h2></div><a className="text-link" href={contact.github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={16} /></a></div><div className="projects-grid">{projects.map((project, i) => <motion.a href={`/projects/${project.slug}`} className="project-card glass" key={project.slug} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}><div className="project-top"><span className="project-number">/{project.number}</span><span className="project-open" aria-label={`View ${project.name}`}><ArrowUpRight size={19} /></span></div><div className={`project-art project-art-${i + 1}`}><ProjectArtwork project={project.slug} /></div><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-card-bottom"><div className="tag-row">{project.tags.slice(0, 3).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><span>View project <ArrowRight size={14} /></span></div></motion.a>)}</div></section>

      <section className="journey-section container"><div className="section-kicker">04 / EDUCATION</div><div className="journey-card glass"><div><span className="journey-label">BACHELOR OF TECHNOLOGY</span><h3>Computer Science &amp; Engineering · Data Science</h3><p>LNCT Group of Colleges, Bhopal</p></div><div className="journey-year">2022 — 2026</div></div></section>

      <footer className="contact-section container" id="contact"><div className="contact-glow" /><div className="section-kicker">05 / WHAT&apos;S NEXT?</div><h2>Have a good idea?<br /><span className="gradient-text">Let&apos;s build it.</span></h2><p>Open to software engineering roles, freelance projects, and collaborating on ideas worth building.</p><div className="contact-links"><a className="button button-primary" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`} target="_blank" rel="noreferrer"><Mail size={17} /> Compose email <ArrowUpRight size={16} /></a><a className="button button-ghost" href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><Phone size={16} /> WhatsApp <ArrowUpRight size={16} /></a><a className="button button-ghost" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a><a className="button button-ghost" href={contact.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub <ArrowUpRight size={16} /></a></div><div className="contact-direct"><a href={`mailto:${contact.email}`}>{contact.email}</a><span>·</span><a href={`tel:${contact.phone}`}>{contact.phone}</a></div><div className="footer-bottom"><a className="brand" href="#home"><span className="brand-mark">A</span><span>ARPIT MISHRA</span></a><span>Designed &amp; built with curiosity.</span><span>© {new Date().getFullYear()} Arpit Mishra</span></div></footer>
    </main>
  );
}
