"use client";
import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin, Mail, Zap } from "lucide-react";

const roles = [
  "Full Stack Engineer",
  "React.js Developer",
  "Node.js & API Builder",
  "Electron.js Desktop Dev",
  "POS Systems Specialist",
];

const techBadges = [
  { label: "React.js",    color: "#61DAFB", x: "8%",  y: "22%", delay: "0s" },
  { label: "Node.js",     color: "#339933", x: "84%", y: "18%", delay: "1.2s" },
  { label: "Electron.js", color: "#47848F", x: "86%", y: "68%", delay: "2s" },
  { label: "MySQL",       color: "#4479A1", x: "6%",  y: "72%", delay: "1.6s" },
  { label: "SQLite",      color: "#14B8A6", x: "48%", y: "88%", delay: "0.8s" },
  { label: "AWS",         color: "#FF9900", x: "14%", y: "48%", delay: "2.4s" },
];

const stats = [
  { value: "4+",  label: "Years Exp." },
  { value: "3",   label: "Companies" },
  { value: "10+", label: "Products" },
  { value: "40%", label: "Less Manual Work" },
];

export default function Hero() {
  const [idx, setIdx]             = useState(0);
  const [text, setText]           = useState("");
  const [typing, setTyping]       = useState(true);

  useEffect(() => {
    let t: NodeJS.Timeout;
    const current = roles[idx];
    if (typing) {
      if (text.length < current.length) {
        t = setTimeout(() => setText(current.slice(0, text.length + 1)), 75);
      } else {
        t = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (text.length > 0) {
        t = setTimeout(() => setText(text.slice(0, -1)), 35);
      } else {
        setIdx(p => (p + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(t);
  }, [text, typing, idx]);

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-bg dot-grid">

      {/* Floating tech badges — desktop only */}
      {techBadges.map(b => (
        <div key={b.label}
          className="absolute hidden lg:flex items-center gap-1.5 glass-sm px-3 py-1.5 rounded-full text-xs border border-white/8"
          style={{ left: b.x, top: b.y, animation: `float 7s ease-in-out ${b.delay} infinite`, color: b.color, fontFamily: "var(--font-fira-mono)" }}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: b.color, boxShadow: `0 0 8px ${b.color}` }} />
          {b.label}
        </div>
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Open badge */}
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm mb-8 border border-lime/25">
          <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
          <span className="text-lime text-xs" style={{ fontFamily: "var(--font-fira-mono)" }}>
            Open to new opportunities
          </span>
          <Zap size={13} className="text-lime" />
        </div>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-extrabold mb-3 leading-none tracking-tight"
          style={{ fontFamily: "var(--font-syne)" }}>
          <span className="text-cream">Rajesh</span>{" "}
          <span className="grad-text">J</span>
        </h1>

        {/* Typewriter */}
        <div className="text-2xl md:text-3xl font-semibold mb-5 h-12 flex items-center justify-center"
          style={{ fontFamily: "var(--font-syne)" }}>
          <span className="text-cream/50">I'm a&nbsp;</span>
          <span className="text-amber cursor" style={{ textShadow: "0 0 25px #F59E0B88" }}>{text}</span>
        </div>

        {/* Tagline */}
        <p className="text-cream/55 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Building <span className="text-amber font-semibold">offline-capable POS systems</span>,{" "}
          <span className="text-teal font-semibold">healthcare platforms</span> and{" "}
          <span className="text-coral font-semibold">real-time IoT dashboards</span> with React, Node.js &amp; Electron — 4 years, 3 companies, 0 downtime excuses.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a href="#projects"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber to-coral text-ink font-bold text-lg hover:scale-105 transition-transform glow-amber"
            style={{ fontFamily: "var(--font-syne)" }}>
            See My Work 🚀
          </a>
          <a href="#contact"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl glass border border-amber/30 text-cream font-bold text-lg hover:border-amber/60 hover:scale-105 transition-all"
            style={{ fontFamily: "var(--font-syne)" }}>
            Hire Me 💬
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-3 mb-16">
          {[
            { icon: Github,   href: "https://github.com/yourusername" },
            { icon: Linkedin, href: "https://linkedin.com/in/yourusername" },
            { icon: Mail,     href: "mailto:j.rajesh256@gmail.com" },
          ].map(({ icon: Icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl glass-sm border border-white/8 flex items-center justify-center text-cream/50 hover:text-amber hover:border-amber/40 hover:scale-110 transition-all">
              <Icon size={17} />
            </a>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {stats.map(s => (
            <div key={s.label} className="glass rounded-2xl p-4 border border-amber/12">
              <div className="text-3xl font-extrabold grad-text-amber mb-1" style={{ fontFamily: "var(--font-syne)" }}>
                {s.value}
              </div>
              <div className="text-cream/40 text-xs" style={{ fontFamily: "var(--font-fira-mono)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/25 hover:text-cream/50 transition group">
        <span className="text-xs" style={{ fontFamily: "var(--font-fira-mono)" }}>scroll</span>
        <ArrowDown size={17} className="animate-bounce group-hover:text-amber" />
      </a>
    </section>
  );
}
