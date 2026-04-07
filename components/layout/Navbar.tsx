"use client";
import { useState, useEffect } from "react";
import { Menu, X, Download, Terminal } from "lucide-react";

const links = [
  { label: "Home",       href: "#home" },
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [open, setOpen]           = useState(false);
  const [active, setActive]       = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.4 }
    );
    document.querySelectorAll("section[id]").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "glass py-3 border-b border-amber/10" : "py-5"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber to-coral flex items-center justify-center glow-amber group-hover:scale-110 transition-transform">
            <Terminal size={17} className="text-ink" />
          </div>
          <span className="font-display font-extrabold text-xl leading-none" style={{ fontFamily: "var(--font-syne)" }}>
            <span className="text-cream">Rajesh</span><span className="grad-text-amber">.J</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  active === l.href.slice(1)
                    ? "text-amber bg-amber/10 border border-amber/25"
                    : "text-cream/60 hover:text-cream hover:bg-white/5"
                }`}
                style={{ fontFamily: "var(--font-syne)" }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="/Rajesh_J_Resume.pdf" download
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber to-coral text-ink font-bold text-sm hover:scale-105 transition-transform glow-amber"
          style={{ fontFamily: "var(--font-syne)" }}>
          <Download size={14} /> Resume
        </a>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-cream/60 hover:text-cream hover:bg-white/5 transition">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden glass border-t border-amber/10 mt-1 p-4 flex flex-col gap-2">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="px-4 py-2.5 rounded-lg text-cream/70 hover:text-cream hover:bg-white/5 transition text-sm font-semibold"
              style={{ fontFamily: "var(--font-syne)" }}>
              {l.label}
            </a>
          ))}
          <a href="/Rajesh_J_Resume.pdf" download
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber to-coral text-ink font-bold text-sm mt-2">
            <Download size={14} /> Download Resume
          </a>
        </div>
      )}
    </nav>
  );
}
