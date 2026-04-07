"use client";
import { MapPin, Phone, Mail, Laptop, Wifi, Code2 } from "lucide-react";
import Image from "next/image";

const highlights = [
  {
    icon: Laptop,
    label: "Desktop App Builder",
    desc: "Cross-platform Electron.js apps that run offline and on web",
    color: "#F59E0B",
  },
  {
    icon: Wifi,
    label: "Offline-First Dev",
    desc: "SQLite ↔ MySQL sync — your app works even without internet",
    color: "#14B8A6",
  },
  {
    icon: Code2,
    label: "API Craftsman",
    desc: "Optimised REST APIs cutting response times by 20–30%",
    color: "#F43F5E",
  },
];

const quickInfo = [
  { icon: MapPin, label: "Location", value: "Chennai, Tamil Nadu, India 🇮🇳" },
  { icon: Phone, label: "Phone", value: "+91 80562 78185" },
  { icon: Mail, label: "Email", value: "j.rajesh256@gmail.com" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 section-alt relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-amber/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-teal/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="text-center mb-20">
          <p
            className="text-coral font-mono text-sm mb-3 tracking-widest uppercase"
            style={{ fontFamily: "var(--font-fira-mono)" }}
          >
            // 01. about
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-cream"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Who Am <span className="grad-text">I?</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — avatar + quick info */}
          <div className="flex flex-col items-center gap-8">
            {/* Avatar */}
            <div className="relative">
              <div className="w-60 h-60 rounded-3xl bg-gradient-to-br from-amber via-coral to-teal p-[3px] animate-glow-amber">
                <div className="relative w-full h-full rounded-3xl bg-ink-card overflow-hidden">
                  <Image
                    src="/rajesh.jpg"
                    alt="Rajesh J"
                    fill
                    className="object-cover rounded-3xl"
                  />
                </div>
              </div>
              {/* Open badge */}
              <div className="absolute -bottom-4 -right-4 glass px-3 py-2 rounded-xl border border-lime/25 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                <span
                  className="text-lime text-xs"
                  style={{ fontFamily: "var(--font-fira-mono)" }}
                >
                  Available
                </span>
              </div>
            </div>

            {/* Quick contact info */}
            <div className="w-full space-y-3">
              {quickInfo.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 glass-sm rounded-xl px-4 py-3 border border-white/5"
                >
                  <Icon size={15} className="text-amber flex-shrink-0" />
                  <div>
                    <p
                      className="text-cream/35 text-xs"
                      style={{ fontFamily: "var(--font-fira-mono)" }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-cream text-sm font-semibold"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — bio + cards */}
          <div className="flex flex-col gap-6">
            <div className="space-y-4 text-cream/65 text-lg leading-relaxed">
              <p>
                Hey! I'm <span className="text-cream font-bold">Rajesh J</span>,
                a Full Stack Software Engineer based in{" "}
                <span className="text-amber font-semibold">Chennai</span> with{" "}
                <span className="text-teal font-semibold">
                  4 years of hands-on experience
                </span>{" "}
                building real products that real businesses depend on every day.
              </p>
              <p>
                My specialty is{" "}
                <span className="text-amber font-semibold">
                  offline-first desktop applications
                </span>{" "}
                — I built{" "}
                <span className="text-coral font-semibold">Astra POS</span>, a
                salon point-of-sale system running on Electron.js with a SQLite
                ↔ MySQL sync layer, so salons never lose a transaction even when
                the internet drops. That 100% uptime goal drives how I think
                about every system I build.
              </p>
              <p>
                I've shipped across{" "}
                <span className="text-teal font-semibold">healthcare</span>{" "}
                (Medshyne, HMS),{" "}
                <span className="text-lime font-semibold">
                  energy monitoring
                </span>{" "}
                (solar + oil IoT dashboards) and{" "}
                <span className="text-coral font-semibold">POS</span> — always
                focused on clean code, fast APIs and UIs that make people's jobs
                easier.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="grid gap-3 mt-2">
              {highlights.map(({ icon: Icon, label, desc, color }) => (
                <div
                  key={label}
                  className="glass rounded-xl p-4 border border-white/5 hover:border-white/15 card-lift flex items-center gap-4"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{
                      backgroundColor: `${color}18`,
                      border: `1px solid ${color}35`,
                    }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div>
                    <p
                      className="text-cream font-bold text-sm"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      {label}
                    </p>
                    <p className="text-cream/45 text-xs mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech pill scroll */}
            <div className="flex flex-wrap gap-2 mt-2">
              {[
                "React.js",
                "Node.js",
                "Electron.js",
                "MySQL",
                "SQLite",
                "Express.js",
                "Redux",
                "MQTT",
                "Agora SDK",
                "AWS",
                "GitHub",
              ].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg bg-amber/8 border border-amber/18 text-amber text-xs font-mono skill-pill cursor-default"
                  style={{ fontFamily: "var(--font-fira-mono)" }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
