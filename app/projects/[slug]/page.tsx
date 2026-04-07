import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { ExternalLink, Github, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return projects.map(p => ({ slug: p.id }));
}

export default function ProjectPage({ params }: Props) {
  const p = projects.find(pr => pr.id === params.slug);
  if (!p) notFound();

  return (
    <main className="min-h-screen bg-ink py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <Link href="/#projects"
          className="inline-flex items-center gap-2 text-cream/40 hover:text-cream transition mb-12 text-sm"
          style={{ fontFamily: "var(--font-fira-mono)" }}>
          <ArrowLeft size={14} /> back to projects
        </Link>

        {/* Hero card */}
        <div className="glass rounded-3xl p-8 border border-white/5 mb-8"
          style={{ borderTopColor: p.color, borderTopWidth: "3px" }}>
          <div className="flex items-center gap-4 mb-5">
            <span className="text-5xl">{p.emoji}</span>
            <div>
              <h1 className="text-4xl font-extrabold text-cream" style={{ fontFamily: "var(--font-syne)" }}>
                {p.title}
              </h1>
              <span className="text-xs font-mono text-cream/35 capitalize"
                style={{ fontFamily: "var(--font-fira-mono)" }}>
                {p.category}
              </span>
            </div>
          </div>

          <p className="text-cream/60 text-lg leading-relaxed mb-6">{p.longDesc}</p>

          <div className="flex flex-wrap gap-3">
            <a href={p.live} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-ink hover:scale-105 transition"
              style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}88)`, fontFamily: "var(--font-syne)" }}>
              <ExternalLink size={15} /> Live Demo
            </a>
            <a href={p.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass-sm border border-white/10 text-cream/65 hover:text-cream transition"
              style={{ fontFamily: "var(--font-syne)" }}>
              <Github size={15} /> View Code
            </a>
          </div>
        </div>

        {/* Highlights */}
        <div className="glass rounded-2xl p-6 border border-white/5 mb-6">
          <h2 className="text-xl font-bold text-cream mb-4" style={{ fontFamily: "var(--font-syne)" }}>
            Key Highlights
          </h2>
          <ul className="space-y-2.5">
            {p.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3 text-cream/65 text-sm">
                <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: p.color }} />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="glass rounded-2xl p-6 border border-white/5">
          <h2 className="text-xl font-bold text-cream mb-4" style={{ fontFamily: "var(--font-syne)" }}>
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {p.tech.map(t => (
              <span key={t}
                className="px-3 py-1.5 rounded-lg text-sm font-mono border border-white/10 text-cream/60"
                style={{ fontFamily: "var(--font-fira-mono)", borderColor: `${p.color}33`, color: p.color }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
