import { experiences } from "@/data/experience";
import { Briefcase, GraduationCap, CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-lime/4 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-lime font-mono text-sm mb-3 tracking-widest uppercase" style={{ fontFamily: "var(--font-fira-mono)" }}>
            // 04. experience
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-cream" style={{ fontFamily: "var(--font-syne)" }}>
            My <span className="grad-text">Career Path</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 timeline-bar opacity-25" />

          <div className="space-y-14">
            {experiences.map((exp, i) => (
              <div key={i}
                className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>

                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-6 z-10">
                  <div className="w-5 h-5 rounded-full border-2 border-ink"
                    style={{ backgroundColor: exp.color, boxShadow: `0 0 16px ${exp.color}88` }} />
                </div>

                {/* Spacer */}
                <div className="hidden md:block flex-1" />

                {/* Card */}
                <div className="flex-1 ml-14 md:ml-0">
                  <div className="glass rounded-2xl p-6 border border-white/5 hover:border-white/12 card-lift transition-all"
                    style={{ borderLeftColor: exp.color, borderLeftWidth: "3px" }}>

                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {exp.type === "work"
                            ? <Briefcase size={13} style={{ color: exp.color }} />
                            : <GraduationCap size={13} style={{ color: exp.color }} />}
                          <span className="text-xs font-mono uppercase tracking-widest"
                            style={{ color: exp.color, fontFamily: "var(--font-fira-mono)" }}>
                            {exp.type === "work" ? "Work Experience" : "Education"}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-cream" style={{ fontFamily: "var(--font-syne)" }}>
                          {exp.role}
                        </h3>
                        <p className="text-cream/55 text-sm">{exp.company} · {exp.location}</p>
                      </div>
                      <span className="flex-shrink-0 px-3 py-1 rounded-lg text-xs font-mono border border-white/8 text-cream/40"
                        style={{ fontFamily: "var(--font-fira-mono)" }}>
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-cream/55 text-sm mb-4 leading-relaxed">{exp.summary}</p>

                    {/* Bullets */}
                    <ul className="space-y-2 mb-4">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-cream/65">
                          <CheckCircle2 size={13} className="mt-0.5 flex-shrink-0" style={{ color: exp.color }} />
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Tech */}
                    {exp.tech && (
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map(t => (
                          <span key={t}
                            className="px-2 py-0.5 rounded text-xs font-mono border border-white/8 text-cream/35"
                            style={{ fontFamily: "var(--font-fira-mono)" }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
