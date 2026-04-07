"use client";
import { useState } from "react";
import { skillGroups, extras } from "@/data/skills";

export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] rounded-full bg-teal/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-teal font-mono text-sm mb-3 tracking-widest uppercase" style={{ fontFamily: "var(--font-fira-mono)" }}>
            // 02. skills
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-cream" style={{ fontFamily: "var(--font-syne)" }}>
            My Tech <span className="grad-text-teal">Stack</span>
          </h2>
          <p className="text-cream/45 mt-4 max-w-xl mx-auto">
            Everything I reach for daily — hover a skill to see how confident I am with it.
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map(grp => (
            <div key={grp.category}
              className="glass rounded-2xl p-6 border border-white/5 hover:border-amber/15 transition-all">
              <h3 className="text-lg font-bold text-cream mb-5 flex items-center gap-2"
                style={{ fontFamily: "var(--font-syne)" }}>
                <span>{grp.emoji}</span> {grp.category}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {grp.skills.map(skill => (
                  <div key={skill.name}
                    onMouseEnter={() => setHovered(skill.name)}
                    onMouseLeave={() => setHovered(null)}
                    className="group p-3 rounded-xl border border-white/5 hover:border-white/18 cursor-default transition-all"
                    style={{ background: hovered === skill.name ? `${skill.color}0D` : "rgba(255,255,255,0.02)" }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-cream/75 group-hover:text-cream transition-colors"
                        style={{ fontFamily: "var(--font-syne)" }}>
                        {skill.name}
                      </span>
                      <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity font-mono"
                        style={{ color: skill.color, fontFamily: "var(--font-fira-mono)" }}>
                        {skill.proficiency}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: hovered === skill.name ? `${skill.proficiency}%` : "0%",
                          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}66)`,
                          boxShadow: `0 0 8px ${skill.color}`,
                        }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Extras */}
        <div className="mt-10 text-center">
          <p className="text-cream/30 text-xs mb-4 font-mono" style={{ fontFamily: "var(--font-fira-mono)" }}>
            + practices &amp; methodologies
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {extras.map(e => (
              <span key={e}
                className="px-3 py-1.5 rounded-lg text-xs border border-white/8 text-cream/40 hover:text-teal hover:border-teal/30 transition skill-pill font-mono cursor-default"
                style={{ fontFamily: "var(--font-fira-mono)" }}>
                {e}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
