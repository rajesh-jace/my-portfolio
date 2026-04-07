"use client";
import { useState } from "react";
import { Mail, Github, Linkedin, Phone, MapPin, Send, Clock } from "lucide-react";

const contactCards = [
  { icon: Mail,    label: "Email",    value: "j.rajesh256@gmail.com",         href: "mailto:j.rajesh256@gmail.com",          color: "#F59E0B" },
  { icon: Phone,   label: "Phone",    value: "+91 80562 78185",                href: "tel:+918056278185",                     color: "#14B8A6" },
  { icon: Linkedin,label: "LinkedIn", value: "linkedin.com/in/yourusername",   href: "https://linkedin.com/in/yourusername",  color: "#0A66C2" },
  { icon: Github,  label: "GitHub",   value: "github.com/yourusername",        href: "https://github.com/yourusername",      color: "#84CC16" },
  { icon: MapPin,  label: "Location", value: "Chennai, Tamil Nadu, India",     href: "#",                                    color: "#F43F5E" },
];

export default function Contact() {
  const [form, setForm]     = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-28 px-6 section-alt relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-teal/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-coral font-mono text-sm mb-3 tracking-widest uppercase" style={{ fontFamily: "var(--font-fira-mono)" }}>
            // 05. contact
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-cream mb-4" style={{ fontFamily: "var(--font-syne)" }}>
            Let's <span className="grad-text">Work Together</span>
          </h2>
          <p className="text-cream/45 max-w-xl mx-auto">
            Looking for a reliable engineer who ships on time and writes code that lasts? Let's talk.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — availability + contact cards */}
          <div className="flex flex-col gap-5">
            {/* Availability card */}
            <div className="glass rounded-2xl p-5 border border-lime/20 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-lime" />
              </div>
              <div>
                <p className="text-cream font-bold" style={{ fontFamily: "var(--font-syne)" }}>
                  Currently Open to Opportunities
                </p>
                <p className="text-cream/45 text-sm">Full-time · Contract · Freelance — Chennai or Remote</p>
              </div>
              <span className="ml-auto w-3 h-3 rounded-full bg-lime animate-pulse flex-shrink-0" />
            </div>

            {/* Contact info cards */}
            {contactCards.map(({ icon: Icon, label, value, href, color }) => (
              <a key={label} href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass rounded-2xl p-4 border border-white/5 hover:border-white/18 card-lift group">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <p className="text-cream/35 text-xs font-mono" style={{ fontFamily: "var(--font-fira-mono)" }}>{label}</p>
                  <p className="text-cream font-semibold text-sm group-hover:text-amber transition-colors"
                    style={{ fontFamily: "var(--font-syne)" }}>
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Right — contact form */}
          <div className="glass rounded-2xl p-8 border border-white/5">
            <h3 className="text-xl font-bold text-cream mb-6" style={{ fontFamily: "var(--font-syne)" }}>
              Send a Message 📬
            </h3>

            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
                <span className="text-5xl">🎉</span>
                <p className="text-cream font-bold text-xl" style={{ fontFamily: "var(--font-syne)" }}>
                  Message Sent!
                </p>
                <p className="text-cream/50 text-sm">I'll get back to you within 24 hours.</p>
                <button onClick={() => setStatus("idle")}
                  className="text-amber text-sm hover:underline mt-2">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { id: "name",  type: "text",  placeholder: "Your Name" },
                    { id: "email", type: "email", placeholder: "your@email.com" },
                  ].map(f => (
                    <div key={f.id}>
                      <label className="block text-cream/40 text-xs font-mono mb-1.5 capitalize"
                        style={{ fontFamily: "var(--font-fira-mono)" }}>
                        {f.id}
                      </label>
                      <input type={f.type} required placeholder={f.placeholder}
                        value={form[f.id as keyof typeof form]}
                        onChange={e => setForm({ ...form, [f.id]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-cream placeholder-cream/20 text-sm focus:outline-none focus:border-amber/50 transition" />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-cream/40 text-xs font-mono mb-1.5"
                    style={{ fontFamily: "var(--font-fira-mono)" }}>subject</label>
                  <input type="text" required placeholder="What's on your mind?"
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-cream placeholder-cream/20 text-sm focus:outline-none focus:border-amber/50 transition" />
                </div>

                <div>
                  <label className="block text-cream/40 text-xs font-mono mb-1.5"
                    style={{ fontFamily: "var(--font-fira-mono)" }}>message</label>
                  <textarea required rows={5} placeholder="Tell me about your project or role..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-cream placeholder-cream/20 text-sm focus:outline-none focus:border-amber/50 transition resize-none" />
                </div>

                <button type="submit" disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-amber to-coral text-ink font-bold hover:scale-[1.02] transition-transform disabled:opacity-60 disabled:cursor-not-allowed glow-amber"
                  style={{ fontFamily: "var(--font-syne)" }}>
                  {status === "sending" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <><Send size={15} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
