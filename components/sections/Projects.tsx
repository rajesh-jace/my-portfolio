"use client";
import { useState } from "react";
import { projects, Project } from "@/data/projects";
import { ExternalLink, Github, Star, CheckCircle2 } from "lucide-react";

type Filter = "all" | "desktop" | "web" | "fullstack" | "dashboard";

const filters: { label: string; value: Filter }[] = [
  { label: "All",       value: "all" },
  { label: "Desktop",   value: "desktop" },
  { label: "Web App",   value: "web" },
  { label: "Dashboard", value: "dashboard" },
];

function ProjectCard({ p, featured }: { p: Project; featured?: boolean }) {
  return (
    <div className={`glass rounded-2xl border border-white/5 hover:border-amber/25 card-lift overflow-hidden group ${featured ? "md:col-span-2" : ""}`}>
      {/* Color top bar */}
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color}44)` }} />

      {/* Visual header */}
      <div className="h-44 flex items-center justify-center relative overflow-hidden"
        style={{ background: `radial-gradient(ellipse at center, ${p.color}1A, transparent 70%), #13131F` }}>
        <div className="absolute text-[120px] font-black opacity-[0.07] select-none"
          style={{ color: p.color, fontFamily: "var(--font-syne)" }}>
          {p.title[0]}
        </div>
        <span className="text-5xl relative z-10">{p.emoji}</span>
        {p.featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 glass px-2 py-1 rounded-lg text-xs text-amber border border-amber/30">
            <Star size={10} fill="currentColor" /> Featured
          </div>
        )}
      </div>

      <div className="p-6">
        {/* Title + category */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-xl font-bold text-cream group-hover:text-amber transition-colors"
            style={{ fontFamily: "var(--font-syne)" }}>
            {p.title}
          </h3>
          <span className="flex-shrink-0 px-2 py-0.5 rounded text-xs border border-white/8 text-cream/35 capitalize"
            style={{ fontFamily: "var(--font-fira-mono)" }}>
            {p.category}
          </span>
        </div>

        <p className="text-cream/55 text-sm leading-relaxed mb-4">{p.shortDesc}</p>

        {/* Key highlights (featured only shows 3) */}
        {featured && (
          <ul className="space-y-1.5 mb-5">
            {p.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-cream/60">
                <CheckCircle2 size={12} className="mt-0.5 flex-shrink-0" style={{ color: p.color }} />
                {h}
              </li>
            ))}
          </ul>
        )}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {p.tech.slice(0, 5).map(t => (
            <span key={t}
              className="px-2 py-1 rounded text-xs font-mono border border-white/8 text-cream/40"
              style={{ fontFamily: "var(--font-fira-mono)" }}>
              {t}
            </span>
          ))}
          {p.tech.length > 5 && (
            <span className="px-2 py-1 rounded text-xs text-cream/25">+{p.tech.length - 5}</span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <a href={p.live} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${p.color}CC, ${p.color}77)`,
              color: "#0D0D14",
              boxShadow: `0 4px 18px ${p.color}30`,
              fontFamily: "var(--font-syne)",
            }}>
            <ExternalLink size={13} /> Live Demo
          </a>
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold glass-sm border border-white/10 text-cream/60 hover:text-cream hover:border-white/25 transition-all"
            style={{ fontFamily: "var(--font-syne)" }}>
            <Github size={13} /> Code
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = projects.filter(p => filter === "all" || p.category === filter);
  const featured  = filtered.find(p => p.featured);
  const rest      = filtered.filter(p => !p.featured);

  return (
    <section id="projects" className="py-28 px-6 section-alt relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-coral/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber font-mono text-sm mb-3 tracking-widest uppercase" style={{ fontFamily: "var(--font-fira-mono)" }}>
            // 03. projects
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-cream mb-4" style={{ fontFamily: "var(--font-syne)" }}>
            Things I've <span className="grad-text-amber">Shipped</span>
          </h2>
          <p className="text-cream/45 max-w-xl mx-auto">
            Real products, real users. Click <span className="text-amber font-semibold">Live Demo</span> on any card to visit the project directly.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map(f => (
            <button key={f.value} onClick={() => setFilter(f.value)}
              className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                filter === f.value
                  ? "bg-gradient-to-r from-amber to-coral text-ink glow-amber"
                  : "glass-sm border border-white/8 text-cream/55 hover:text-cream hover:border-white/25"
              }`}
              style={{ fontFamily: "var(--font-syne)" }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured && <ProjectCard p={featured} featured />}
          {rest.map(p => <ProjectCard key={p.id} p={p} />)}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-amber/20 text-cream/60 hover:text-cream hover:border-amber/45 transition-all text-sm font-semibold"
            style={{ fontFamily: "var(--font-syne)" }}>
            <Github size={15} /> View all repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
