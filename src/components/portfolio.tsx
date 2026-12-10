"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, Asterisk, AudioWaveform, Camera, Clapperboard, Instagram, Maximize2, Menu, Megaphone, Minimize2, MousePointer2, PenTool, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const INSTAGRAM_PROFILE = "https://www.instagram.com/archna_ashok_/";
const NAV = ["About", "Services", "Work", "Skills", "Experience"];
const CATEGORIES = ["All work", "Graphic Design", "Video Editing", "Videography"];
type DesignWork = { type: "pdf"; title: string; src: string; pages: number; detail?: string; openInNewTab?: boolean } | { type: "image"; title: string; src: string; alt: string };
const designWorks: DesignWork[] = [
  { type: "pdf", title: "Brand Book", src: "/my-works/brand-book/brand-book.pdf", pages: 39 },
  { type: "pdf", title: "Menu Book Design", src: "/my-works/menu-book/Menu Book.pdf", pages: 0, detail: "Graphic Design / Print Design", openInNewTab: true },
];
const editingWorks = [{ src: "/videos/video-editing/edit1.mp4" }];
const imageWorks = [
  { title: "CAKE", src: "/my-works/CAKE.jpg", alt: "CAKE poster artwork" },
  { title: "Event Poster", src: "/my-works/event%20poster.jpg", alt: "Event poster artwork" },
  { title: "PRODUCT", src: "/my-works/PRODUCT.jpg", alt: "PRODUCT poster artwork" },
  { title: "STARBUCKS", src: "/my-works/STARBUCKS.jpg", alt: "STARBUCKS poster artwork" },
];
const allDesignWorks: DesignWork[] = [...designWorks, ...imageWorks.map((project) => ({ ...project, type: "image" as const }))];
const videographyWorks = [
  { src: "/videos/videography/production.mp4", title: "Production" },
  { src: "/videos/videography/FLYY%20OUT.mp4", title: "FLYY OUT" },
];
const services = [
  { name: "Video Editing", detail: "Carefully crafted stories, made to connect across every screen.", icon: Clapperboard },
  { name: "Color Grading", detail: "Cinematic color and tone that bring every story to life.", icon: Sparkles },
  { name: "Graphic Design", detail: "Memorable visuals that help your brand find its own point of view.", icon: PenTool },
  { name: "Videography", detail: "Real moments, beautifully captured and given room to breathe.", icon: Camera },
  { name: "Social Media Marketing", detail: "Thoughtful content and a clear strategy to help brands connect.", icon: Megaphone },
];
const skills = ["Adobe Photoshop", "Adobe Illustrator", "Adobe Premiere Pro", "Adobe After Effects", "DaVinci Resolve", "Canva", "Meta Ads Manager"];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={reduceMotion ? { duration: 0 } : { duration: .58, delay, ease: [.2, .65, .3, 1] }}>{children}</motion.div>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const sections = NAV.map((item) => document.getElementById(item.toLowerCase())).filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-18% 0px -62% 0px", threshold: [0, .2, .45, .7] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <header className="sticky top-0 z-40 border-b border-white/[.07] bg-[#111110]/90 backdrop-blur-xl">
    <div className="shell flex h-[68px] items-center justify-between">
      <a className="flex flex-col" href="#home" aria-label="Archana, home"><span className="text-[19px] font-bold leading-none tracking-[-.08em]">archana<span className="text-[#d3f36b]">.</span></span><span className="mt-[5px] text-[8px] tracking-[.16em] text-[#908f87]">VISUAL CREATOR</span></a>
      <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">{NAV.map((item) => { const id = item.toLowerCase(); const active = activeSection === id; return <a className={`nav-link${active ? " active" : ""}`} aria-current={active ? "location" : undefined} href={`#${id}`} key={item}>{item}{active && <motion.span className="nav-active-indicator" layoutId="nav-active-indicator" transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}/>}</a>; })}</nav>
      <div className="hidden items-center gap-5 sm:flex"><span className="availability"><span className="pulse"/>Available for projects</span><a className="btn btn-ghost min-h-[36px] px-[15px]" href="#contact">Let’s talk <ArrowUpRight size={13}/></a></div>
      <button className="flex size-10 items-center justify-center border border-white/10 bg-transparent text-[#f0efe9] md:hidden" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
    </div>
    {menuOpen && <nav id="mobile-navigation" className="mobile-menu md:hidden" aria-label="Mobile navigation">{NAV.map((item) => { const id = item.toLowerCase(); const active = activeSection === id; return <a className={active ? "active" : ""} aria-current={active ? "location" : undefined} key={item} href={`#${id}`} onClick={() => setMenuOpen(false)}>{item} <ArrowUpRight className="inline" size={14}/></a>; })}<a href="#contact" onClick={() => setMenuOpen(false)}>Get in touch <ArrowUpRight className="inline" size={14}/></a></nav>}
  </header>;
}

function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const move = (event: PointerEvent) => { if (cursor.current) { cursor.current.style.transform = `translate3d(${event.clientX - 4}px, ${event.clientY - 4}px, 0)`; cursor.current.style.display = "block"; } };
    const down = () => cursor.current?.classList.add("active");
    const up = () => cursor.current?.classList.remove("active");
    const leave = () => { if (cursor.current) cursor.current.style.display = "none"; };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down); window.addEventListener("pointerup", up); document.addEventListener("mouseleave", leave);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", down); window.removeEventListener("pointerup", up); document.removeEventListener("mouseleave", leave); };
  }, []);
  return <div className="cursor-dot hidden md:block" ref={cursor} aria-hidden="true"/>;
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const stagger: Variants = { hidden: {}, visible: { transition: { staggerChildren: .12, delayChildren: .04 } } };
  const reveal: Variants = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: .58, ease: [.2, .65, .3, 1] } } };
  return <section id="home" className="shell grid min-h-[640px] items-center py-[76px] lg:min-h-[calc(100svh-68px)] lg:py-[66px]">
    <div className="hero-grid"><motion.div initial={reduceMotion ? "visible" : "hidden"} animate="visible" variants={stagger}>
      <motion.span variants={reveal} className="eyebrow">The work of Archana</motion.span>
      <motion.h1 variants={stagger} className="hero-title hero-name"><motion.span variants={reveal}>Hi, I’m Archana</motion.span><motion.span variants={reveal} className="serif hero-accent">Ashokan.</motion.span></motion.h1>
      <motion.p variants={reveal} className="hero-copy"><strong>Creative Digital Marketer &amp; Visual Creator.</strong><br/><span className="hero-roles">Digital Marketer · Graphic Designer · Video Editor · Videographer</span><br/>I turn creative ideas into meaningful digital experiences through design, video and digital marketing.</motion.p>
      <motion.div variants={stagger} className="hero-links"><motion.a variants={reveal} className="btn btn-primary" href="#work">Explore my work <ArrowDown size={14}/></motion.a><motion.a variants={reveal} className="btn btn-ghost" href="#contact">Get in touch <ArrowUpRight size={14}/></motion.a></motion.div>
    </motion.div>
    <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .18, ease: [.2,.65,.3,1] }}>
      <Image className="hero-art-image" src="/images/archana-hero.jpg" alt="Archana Ashokan" fill priority sizes="(max-width: 640px) 100vw, (max-width: 900px) 44vw, 38vw"/><span className="hero-art-top"><span className="pulse"/> Create with intention</span><div className="hero-art-bottom"><strong>Ideas into impact.</strong><span>STRATEGY · DESIGN · STORY</span></div><span className="hero-art-number">01 — 25</span>
    </motion.div></div>
  </section>;
}

function Ticker() {
  const items = ["STRATEGY WITH SOUL", "DESIGNED TO CONNECT", "STORIES THAT STAY", "GOOD IDEAS, WELL MADE"];
  return <div className="ticker" aria-label="Strategy with soul. Designed to connect. Stories that stay. Good ideas, well made."><div className="ticker-track" aria-hidden="true">{[...items,...items,...items,...items].map((x,i)=><span className="ticker-item" key={`${x}-${i}`}>{x}</span>)}</div></div>;
}

function About() {
  return <section id="about" className="shell portfolio-section compact-top-section"><div className="about-grid"><Reveal><div className="about-image"><Image src="/images/archana-about.jpg" alt="Archana Ashokan" fill sizes="(max-width: 640px) 85vw, (max-width: 900px) 42vw, 32vw"/><span className="about-image-caption">A LITTLE BIT OF CREATIVE ENERGY</span></div></Reveal><Reveal delay={.08}><span className="eyebrow">A bit about me</span><h2 className="section-heading">About <span className="serif text-[#d3f36b]">Me.</span></h2><div className="about-text"><p>I&apos;m Archana Ashokan, a creative professional interested in digital marketing, graphic design, video editing and videography.</p><p>I enjoy exploring creative ideas, developing visual content and creating engaging digital experiences.</p><p>My journey is driven by creativity, curiosity and a passion for learning new things. I love combining visual storytelling with digital strategies to create meaningful work.</p><p>I&apos;m continuously developing my skills and exploring new opportunities to grow in the creative and digital industry.</p></div></Reveal></div></section>;
}

function Services() {
  return <section id="services" className="portfolio-section compact-top-section border-y border-white/[.07] bg-[#141413]"><div className="shell"><Reveal><span className="eyebrow">What I can help with</span><h2 className="section-heading">A good idea deserves <span className="serif text-[#d3f36b]">good company.</span></h2></Reveal><div className="service-grid">{services.map((service,i)=>{const Icon=service.icon;return <Reveal delay={i*.035} key={service.name}><article className="service-card h-full"><span className="service-num">0{i+1} / 05</span><div className="service-icon"><Icon size={17} strokeWidth={1.5}/></div><h3>{service.name}</h3><p>{service.detail}</p><ArrowUpRight className="absolute right-5 top-5 text-[#908f87] transition-transform group-hover:-translate-y-1" size={14}/></article></Reveal>;})}</div></div></section>;
}

function VideoCard({ src, label, className = "", onOpen }: { src: string; label: string; className?: string; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const showFrame = () => { video.currentTime = Math.min(.5, video.duration / 4); };
    video.addEventListener("loadedmetadata", showFrame);
    return () => video.removeEventListener("loadedmetadata", showFrame);
  }, [src]);
  return <motion.button className={`media-card video-card ${className}`} type="button" onClick={onOpen} aria-label={`Play ${label}`} whileHover={reduceMotion ? undefined : { scale: 1.012 }} whileTap={reduceMotion ? undefined : { scale: .99 }}><motion.video ref={videoRef} src={src} muted playsInline preload="metadata" initial={reduceMotion ? false : { opacity: 0, scale: 1.015 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .2 }} transition={reduceMotion ? { duration: 0 } : { duration: .65, ease: [.2, .65, .3, 1] }}/><span className="play-button" aria-hidden="true"/></motion.button>;
}
function Work() {
  const [filter, setFilter] = useState("All work");
  const [viewer, setViewer] = useState<{ type: "pdf"; src: string; title: string } | { type: "video"; src: string; title: string } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewerRef = useRef<HTMLElement>(null);
  const showDesign = filter === "All work" || filter === "Graphic Design";
  const showEditing = filter === "All work" || filter === "Video Editing";
  const showVideo = filter === "All work" || filter === "Videography";
  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === viewerRef.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);
  useEffect(() => {
    if (!viewer) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.fullscreenElement) setViewer(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [viewer]);
  const openPdf = (project: (typeof designWorks)[number]) => setViewer({ type: "pdf", src: project.src, title: project.title });
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await viewerRef.current?.requestFullscreen();
    } catch { /* Fullscreen is optional when the browser does not allow it. */ }
  };
  const closeViewer = () => { if (document.fullscreenElement) void document.exitFullscreen(); setViewer(null); };
  return <section id="work" className="shell portfolio-section compact-top-section work-section">
    <Reveal><div className="portfolio-header"><div><span className="eyebrow">Selected creative work</span><h2 className="section-heading">A little of <span className="serif text-[#d3f36b]">what I do.</span></h2></div><span className="hidden items-center gap-2 pb-2 text-[10px] text-[#908f87] sm:flex"><MousePointer2 size={13}/> Pick a discipline</span></div></Reveal>
    <div className="filter-list mt-7" aria-label="Filter projects">{CATEGORIES.map(category=><button className={`filter-btn${filter===category?" active":""}`} type="button" key={category} onClick={()=>setFilter(category)} aria-pressed={filter===category}>{category}</button>)}</div>
    {showDesign && <div className="work-category design-category"><Reveal><h3 className="work-category-title">Graphic Design</h3></Reveal><div className="project-grid design-grid">{allDesignWorks.map((project,i)=><Reveal key={project.src} delay={i*.06}><article className="media-card design-card">{project.type === "pdf" ? <div className={"pdf-cover" + (project.src.includes("brand-book") ? " pdf-cover-landscape" : " pdf-cover-portrait")}><iframe src={project.src + "#page=1&zoom=page-fit&toolbar=0&navpanes=0"} title={project.title + " cover"} loading="lazy" tabIndex={-1} aria-hidden="true"/><span className="pdf-cover-shade"/>{project.openInNewTab ? <a className="pdf-cover-link" href={project.src} target="_blank" rel="noopener noreferrer" aria-label={"Open " + project.title + " PDF in a new tab"}><span className="pdf-cover-open"><Maximize2 size={15}/> View Project</span></a> : <button className="pdf-cover-open" type="button" onClick={()=>openPdf(project)} aria-label={"View " + project.title}><Maximize2 size={15}/> View Project</button>}</div> : <div className="design-image"><Image src={project.src} alt={project.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 32vw"/></div>}<div className="project-meta"><h3>{project.title}</h3><span>{project.type === "pdf" ? (project.detail ?? "PDF / " + project.pages + " pages") : "IMAGE"}</span></div></article></Reveal>)}</div></div>}
    {showEditing && <div className="work-category video-category"><Reveal><span className="eyebrow">Video Editing</span><h3 className="work-category-title">Other Works</h3></Reveal><div className="video-project-grid single-video-grid">{editingWorks.map((work,i)=><Reveal key={work.src} delay={i*.06}><VideoCard src={work.src} label="video editing work" className="wide-video-card" onOpen={()=>setViewer({type:"video",src:work.src,title:"Video editing work"})}/></Reveal>)}</div></div>}
    {showVideo && <div className="work-category video-category"><Reveal><span className="eyebrow">Videography</span></Reveal><div className="video-project-grid">{videographyWorks.map((work,i)=><Reveal key={work.src} delay={i*.06}><article className="video-project"><VideoCard src={work.src} label={work.title + " videography"} className="cinematic-card" onOpen={()=>setViewer({type:"video",src:work.src,title:work.title})}/><div className="project-meta"><h3>{work.title}</h3><span>Videography</span></div></article></Reveal>)}</div></div>}
    {viewer && <div className="viewer-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)closeViewer();}}><section ref={viewerRef} className={`viewer-panel${viewer.type==="pdf"?" pdf-viewer-panel":""}`} role="dialog" aria-modal="true" aria-label={viewer.title}><div className="viewer-bar"><span className="viewer-title">{viewer.type==="pdf"?viewer.title:"Now playing"}</span><button className="viewer-control fullscreen-control" type="button" onClick={toggleFullscreen} aria-label={isFullscreen?"Exit fullscreen":"View fullscreen"}>{isFullscreen?<Minimize2 size={16}/>:<Maximize2 size={16}/>}</button><button className="viewer-close" type="button" onClick={closeViewer} aria-label="Close preview"><X size={19}/></button></div>{viewer.type==="pdf"?<iframe className="viewer-pdf" src={`${viewer.src}#zoom=page-fit&toolbar=1&navpanes=0&view=Fit`} title={`${viewer.title} PDF preview`} loading="eager"/>:<video className="viewer-video" src={viewer.src} controls autoPlay playsInline/>}</section></div>}
  </section>;
}

function Skills() {
  return <section id="skills" className="portfolio-section border-y border-white/[.07] bg-[#141413]"><div className="shell skills-layout"><Reveal><span className="eyebrow">The creative toolkit</span><h2 className="section-heading">Ideas meet <span className="serif text-[#d3f36b]">the tools.</span></h2><p className="skills-copy">A thoughtfully chosen mix of tools to take an idea from a first rough sketch to something ready for the real world.</p></Reveal><div className="skill-list pt-3">{skills.map((skill,i)=><Reveal delay={i*.04} key={skill}><div className="skill-item"><span className="skill-dot"/><span>{skill}</span><ArrowUpRight className="ml-auto shrink-0 text-[#908f87]" size={13}/></div></Reveal>)}<Reveal delay={.28}><div className="skill-item"><AudioWaveform size={14} className="text-[#d3f36b]"/><span>Ideas & good instincts</span><Asterisk className="ml-auto shrink-0 text-[#908f87]" size={14}/></div></Reveal></div></div></section>;
}

function Experience() {
  return <section id="experience" className="shell portfolio-section"><Reveal><span className="eyebrow">Education</span><h2 className="section-heading">Creative <span className="serif text-[#d3f36b]">Training.</span></h2></Reveal><div className="timeline mt-8"><Reveal><article className="timeline-item"><div><h3>ROOTMEDIA</h3></div><div><span className="timeline-date">Kozhikode | May 2026 &ndash; December 2026</span><p>Completed creative media training at Rootmedia, gaining practical knowledge and hands-on experience in Video Editing, Graphic Design, Production, Color Grading and Social Media Marketing.</p></div></article></Reveal></div></section>;
}

function Contact() {
  return <section id="contact" className="shell pb-16 pt-10 sm:pb-24"><div className="contact-box"><Reveal><span className="eyebrow">Let&apos;s make something matter</span><h2 className="section-heading">Have a project in mind? <span className="serif text-[#d3f36b]">Let&apos;s create something impactful.</span></h2><p className="contact-copy">Big idea, small question, or just want to say hello? I&apos;d love to hear what you have in mind.</p></Reveal><div className="mt-9"><Reveal delay={.1}><a className="btn btn-primary" href={INSTAGRAM_PROFILE} target="_blank" rel="noopener noreferrer"><Instagram size={16}/>Connect on Instagram <ArrowUpRight size={14}/></a></Reveal></div></div></section>;
}

function Footer(){return <footer className="shell footer"><a href="#home" className="footer-name">archana<span className="text-[#d3f36b]">.</span></a><nav className="footer-nav" aria-label="Footer navigation"><a href="#about">About</a><a href="#services">Services</a><a href="#work">Work</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav><span>© {new Date().getFullYear()} Archana. Made with intention.</span></footer>;}

export default function Portfolio(){return <><div className="grain" aria-hidden="true"/><CustomCursor/><Header/><main><Hero/><Ticker/><About/><Services/><Work/><Skills/><Experience/><Contact/></main><Footer/><a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#d3f36b] focus:p-3 focus:text-black" href="#home">Back to top</a></>}
