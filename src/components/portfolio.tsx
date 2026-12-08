"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Asterisk, AudioWaveform, Camera, Clapperboard, Image as ImageIcon, Mail, Menu, MessageCircle, Megaphone, MousePointer2, PenTool, Sparkles, Video, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

const CONTACT_EMAIL = "hello@archana.design";
const NAV = ["About", "Services", "Work", "Skills", "Experience"];
const CATEGORIES = ["All work", "Social media", "Video editing", "Graphic design", "Videography"];
const projects = [
  { title: "The Sunday Ritual", category: "Social media", label: "CAMPAIGN · LIFESTYLE", image: "photo-1600210492486-724fe5c67fb0", color: "e8d5bd" },
  { title: "Nara — Made to Matter", category: "Graphic design", label: "BRAND IDENTITY · BEAUTY", image: "photo-1608571423902-eed4a5ad8108", color: "e7d8cb" },
  { title: "Somewhere, Slower", category: "Videography", label: "CAMPAIGN FILM · TRAVEL", image: "photo-1470770841072-f978cf4d019e", color: "b7c6cc" },
  { title: "Made in the Moment", category: "Video editing", label: "REEL · CREATOR CONTENT", image: "photo-1492684223066-81342ee5ff30", color: "d6c4a8" },
  { title: "Field Notes No. 01", category: "Graphic design", label: "EDITORIAL · ART DIRECTION", image: "photo-1490481651871-ab68de25d43d", color: "dec8b8" },
  { title: "Good Things Grow", category: "Social media", label: "CAMPAIGN · FOOD & DRINK", image: "photo-1547592180-85f173990554", color: "ced5b7" },
  { title: "After the Rain", category: "Videography", label: "SHORT FILM · ATMOSPHERE", image: "photo-1441974231531-c6227db76b6e", color: "c2c5bb" },
  { title: "Colour Outside", category: "Video editing", label: "MOTION · CULTURE", image: "photo-1492684223066-81342ee5ff30", color: "d6c4a8" },
];
const services = [
  { name: "Digital marketing", detail: "Smart, considered strategies designed to move your business forward.", icon: Megaphone },
  { name: "Social media", detail: "Thoughtful content and a distinctive voice people want to follow.", icon: MessageCircle },
  { name: "Video editing", detail: "Carefully crafted stories, made to connect across every screen.", icon: Clapperboard },
  { name: "Graphic design", detail: "Memorable visuals that help your brand find its own point of view.", icon: PenTool },
  { name: "Videography", detail: "Real moments, beautifully captured and given room to breathe.", icon: Camera },
  { name: "Content creation", detail: "Fresh, original ideas that make your next post a little less predictable.", icon: Sparkles },
];
const skills = ["Adobe Photoshop", "Adobe Illustrator", "Adobe Premiere Pro", "Adobe After Effects", "DaVinci Resolve", "Canva", "Meta Ads Manager"];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .58, delay, ease: [.2, .65, .3, 1] }}>{children}</motion.div>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-white/[.07] bg-[#111110]/90 backdrop-blur-xl">
    <div className="shell flex h-[68px] items-center justify-between">
      <a className="flex flex-col" href="#home" aria-label="Archana, home"><span className="text-[19px] font-bold leading-none tracking-[-.08em]">archana<span className="text-[#d3f36b]">.</span></span><span className="mt-[5px] text-[8px] tracking-[.16em] text-[#908f87]">VISUAL CREATOR</span></a>
      <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">{NAV.map((item) => <a className="text-[10px] text-[#908f87] transition-colors hover:text-[#f0efe9]" href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}</nav>
      <div className="hidden items-center gap-5 sm:flex"><span className="availability"><span className="pulse"/>Available for projects</span><a className="btn btn-ghost min-h-[36px] px-[15px]" href="#contact">Let’s talk <ArrowUpRight size={13}/></a></div>
      <button className="flex size-10 items-center justify-center border border-white/10 bg-transparent text-[#f0efe9] md:hidden" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
    </div>
    {menuOpen && <nav id="mobile-navigation" className="mobile-menu md:hidden" aria-label="Mobile navigation">{NAV.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item} <ArrowUpRight className="inline" size={14}/></a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>Get in touch <ArrowUpRight className="inline" size={14}/></a></nav>}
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
  return <section id="home" className="shell grid min-h-[640px] items-center py-[76px] lg:min-h-[calc(100svh-68px)] lg:py-[66px]">
    <div className="hero-grid"><motion.div initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.2,.65,.3,1] }}>
      <span className="eyebrow">The work of Archana</span>
      <h1 className="hero-title"><span>CREATIVE</span><span className="serif hero-accent">MINDS.</span><span>DIGITAL</span><span>IMPACT.</span></h1>
      <p className="hero-copy">Digital marketer & visual creator. I bring thoughtful ideas to life through strategy, imagery, and stories worth sharing.</p>
      <div className="hero-links"><a className="btn btn-primary" href="#work">Explore my work <ArrowDown size={14}/></a><a className="btn btn-ghost" href="#contact">Get in touch <ArrowUpRight size={14}/></a></div>
    </motion.div>
    <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .18, ease: [.2,.65,.3,1] }}>
      <Image className="hero-art-image" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1120&q=85" alt="Artistic editorial portrait in warm natural light" fill priority sizes="(max-width: 640px) 100vw, (max-width: 900px) 44vw, 38vw"/><span className="hero-art-top"><span className="pulse"/> Create with intention</span><div className="hero-art-bottom"><strong>Ideas into impact.</strong><span>STRATEGY · DESIGN · STORY</span></div><span className="hero-art-number">01 — 25</span><div className="absolute inset-x-5 bottom-0 h-px origin-left animate-[grow_1s_.5s_both] bg-[#d3f36b]"/>
    </motion.div></div>
  </section>;
}

function Ticker() {
  const items = ["STRATEGY WITH SOUL", "DESIGNED TO CONNECT", "STORIES THAT STAY", "GOOD IDEAS, WELL MADE"];
  return <div className="ticker" aria-label="Strategy with soul. Designed to connect. Stories that stay. Good ideas, well made."><div className="ticker-track" aria-hidden="true">{[...items,...items,...items,...items].map((x,i)=><span className="ticker-item" key={`${x}-${i}`}>{x}</span>)}</div></div>;
}

function About() {
  return <section id="about" className="shell py-28 sm:py-36"><div className="about-grid"><Reveal><div className="about-image"><Image src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=85" alt="Portrait of a creative professional against a clean studio background" fill sizes="(max-width: 640px) 85vw, (max-width: 900px) 42vw, 32vw"/><span className="about-image-caption">A LITTLE BIT OF CREATIVE ENERGY</span></div></Reveal><Reveal delay={.08}><span className="eyebrow">A bit about me</span><h2 className="section-heading">The best work starts with <span className="serif text-[#d3f36b]">curiosity.</span></h2><div className="about-text"><p>I’m Archana, a digital marketer and visual creator who enjoys turning ideas into things people can actually feel.</p><p>From the first spark of a campaign to its final frame, I bring strategy, graphic design, video editing, and videography together to make thoughtful, engaging work for the people it’s made to reach.</p><p>I’m happiest somewhere between a good story and a better idea — learning, experimenting, and always looking for a fresh way to make something matter.</p></div><div className="about-facts"><div className="about-fact"><strong>4+</strong><span>Creative disciplines</span></div><div className="about-fact"><strong>1 eye</strong><span>For the little details</span></div><div className="about-fact"><strong>∞ ideas</strong><span>Ready to get moving</span></div></div></Reveal></div></section>;
}

function Services() {
  return <section id="services" className="border-y border-white/[.07] bg-[#141413] py-28 sm:py-36"><div className="shell"><Reveal><span className="eyebrow">What I can help with</span><h2 className="section-heading">A good idea deserves <span className="serif text-[#d3f36b]">good company.</span></h2></Reveal><div className="service-grid">{services.map((service,i)=>{const Icon=service.icon;return <Reveal delay={i*.035} key={service.name}><article className="service-card h-full"><span className="service-num">0{i+1} / 06</span><div className="service-icon"><Icon size={17} strokeWidth={1.5}/></div><h3>{service.name}</h3><p>{service.detail}</p><ArrowUpRight className="absolute right-5 top-5 text-[#908f87] transition-transform group-hover:-translate-y-1" size={14}/></article></Reveal>;})}</div></div></section>;
}

function Work() {
  const [filter,setFilter]=useState("All work");
  const visible=filter === "All work" ? projects : projects.filter(p=>p.category===filter);
  return <section id="work" className="shell py-28 sm:py-36"><Reveal><div className="portfolio-header"><div><span className="eyebrow">Selected projects · 2024—26</span><h2 className="section-heading">A little of <span className="serif text-[#d3f36b]">what I do.</span></h2></div><span className="hidden items-center gap-2 pb-2 text-[10px] text-[#908f87] sm:flex"><MousePointer2 size={13}/> Pick a discipline</span></div></Reveal>
    <div className="filter-list mt-7" aria-label="Filter projects">{CATEGORIES.map(category=><button className={`filter-btn${filter===category?" active":""}`} type="button" key={category} onClick={()=>setFilter(category)} aria-pressed={filter===category}>{category}</button>)}</div>
    <motion.div className="project-grid" layout>{visible.map((project,i)=><motion.article layout className="project-card" key={project.title} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .28, delay: i*.025 }}><a href="#contact" className="group block" aria-label={`${project.title}, ${project.category} project. Get in touch to discuss similar work.`}><div className="project-image"><Image src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1100&q=82`} alt={`${project.title} — ${project.label.toLowerCase()} creative project`} fill sizes="(max-width: 640px) 48vw, (max-width: 900px) 48vw, 54vw" style={{ objectPosition: "center", backgroundColor: `#${project.color}` }}/><span className="project-arrow"><ArrowUpRight size={16}/></span></div><div className="project-meta"><h3>{project.title}</h3><span>{project.label}</span></div></a></motion.article>)}</motion.div>
    <p className="mt-6 text-[10px] leading-relaxed text-[#77766f]">Concept work and creative studies. Project names describe original portfolio concepts.</p>
  </section>;
}

function Skills() {
  return <section id="skills" className="border-y border-white/[.07] bg-[#141413] py-28 sm:py-32"><div className="shell skills-layout"><Reveal><span className="eyebrow">The creative toolkit</span><h2 className="section-heading">Ideas meet <span className="serif text-[#d3f36b]">the tools.</span></h2><p className="skills-copy">A thoughtfully chosen mix of tools to take an idea from a first rough sketch to something ready for the real world.</p></Reveal><div className="skill-list pt-3">{skills.map((skill,i)=><Reveal delay={i*.04} key={skill}><div className="skill-item"><span className="skill-dot"/><span>{skill}</span><ArrowUpRight className="ml-auto shrink-0 text-[#908f87]" size={13}/></div></Reveal>)}<Reveal delay={.28}><div className="skill-item"><AudioWaveform size={14} className="text-[#d3f36b]"/><span>Ideas & good instincts</span><Asterisk className="ml-auto shrink-0 text-[#908f87]" size={14}/></div></Reveal></div></div></section>;
}

function Experience() {
  return <section id="experience" className="shell py-28 sm:py-36"><div className="timeline-grid"><Reveal><span className="eyebrow">The road so far</span><h2 className="section-heading">Learning by <span className="serif text-[#d3f36b]">doing.</span></h2><p className="skills-copy">Every great creative has to start somewhere. Here’s a little of my journey.</p></Reveal><div className="timeline"><Reveal><article className="timeline-item"><span className="timeline-date">2024 — 2026</span><div><h3>GVHSS Karthikapuram</h3><p>Education · Building foundations and finding a creative point of view.</p></div></article></Reveal><Reveal delay={.1}><article className="timeline-item"><span className="timeline-date">MAY — DEC 2026</span><div><h3>Rootmedia</h3><p>Kozhikode · A hands-on creative experience in digital marketing and visual storytelling.</p></div></article></Reveal></div></div></section>;
}

function Contact() {
  function handleSubmit(event:FormEvent<HTMLFormElement>){event.preventDefault();const data=new FormData(event.currentTarget);const name=String(data.get("name")??"").trim();const email=String(data.get("email")??"").trim();const message=String(data.get("message")??"").trim();if(!name||!email||!message)return;const subject=encodeURIComponent(`Portfolio inquiry from ${name}`);const body=encodeURIComponent(`Hi Archana,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;}
  return <section id="contact" className="shell pb-16 pt-10 sm:pb-24"><div className="contact-box"><Reveal><span className="eyebrow">Let’s make something matter</span><h2 className="section-heading">Have a project in mind? <span className="serif text-[#d3f36b]">Let’s create something impactful.</span></h2><p className="contact-copy">Big idea, small question, or just want to say hello? I’d love to hear what you have in mind.</p></Reveal><div className="contact-grid"><Reveal delay={.1}><div className="contact-details"><div className="contact-detail"><Mail size={16}/><div><strong>Say hello</strong><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div></div><div className="contact-detail"><MessageCircle size={16}/><div><strong>Instagram</strong><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">Find me on Instagram <ArrowUpRight className="inline" size={11}/></a></div></div><div className="contact-detail"><Video size={16}/><div><strong>WhatsApp</strong><a href={`https://wa.me/?text=${encodeURIComponent("Hi Archana! I found your portfolio and would love to chat about a project.")}`} target="_blank" rel="noopener noreferrer">Start a conversation <ArrowUpRight className="inline" size={11}/></a></div></div><div className="social-links"><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer"><ImageIcon size={13}/>Instagram <ArrowUpRight size={11}/></a><a href={`https://wa.me/?text=${encodeURIComponent("Hi Archana! I found your portfolio and would love to chat about a project.")}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={13}/>WhatsApp <ArrowUpRight size={11}/></a></div><p className="mt-5 max-w-xs text-[9px] leading-relaxed text-[#68675f]">Contact details are starter examples. Update the email and add Archana’s social profiles before publishing.</p></div></Reveal><Reveal delay={.17}><form className="form-grid" onSubmit={handleSubmit}><div className="form-field"><label htmlFor="name">Your name</label><input id="name" name="name" type="text" placeholder="Name" autoComplete="name" required maxLength={100}/></div><div className="form-field"><label htmlFor="email">Your email</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254}/></div><div className="form-field full"><label htmlFor="message">A little about your project</label><textarea id="message" name="message" placeholder="What are you thinking?" required maxLength={3000}/></div><div className="form-field full"><button className="btn btn-primary form-submit" type="submit">Write me an email <ArrowUpRight size={14}/></button><p className="text-[9px] text-[#77766f]">Your email app opens with your message ready to send.</p></div></form></Reveal></div></div></section>;
}

function Footer(){return <footer className="shell footer"><a href="#home" className="footer-name">archana<span className="text-[#d3f36b]">.</span></a><nav className="footer-nav" aria-label="Footer navigation"><a href="#about">About</a><a href="#services">Services</a><a href="#work">Work</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav><span>© {new Date().getFullYear()} Archana. Made with intention.</span></footer>;}

export default function Portfolio(){return <><div className="grain" aria-hidden="true"/><CustomCursor/><Header/><main><Hero/><Ticker/><About/><Services/><Work/><Skills/><Experience/><Contact/></main><Footer/><a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#d3f36b] focus:p-3 focus:text-black" href="#home">Back to top</a></>}
