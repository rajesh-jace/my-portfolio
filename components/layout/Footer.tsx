import { Terminal, Heart, Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { icon: Github,   href: "https://github.com/yourusername",          label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yourusername",     label: "LinkedIn" },
  { icon: Mail,     href: "mailto:j.rajesh256@gmail.com",             label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-amber/10 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber to-coral flex items-center justify-center">
            <Terminal size={15} className="text-ink" />
          </div>
          <span className="font-display font-extrabold text-lg" style={{ fontFamily: "var(--font-syne)" }}>
            <span className="text-cream">Rajesh</span><span className="grad-text-amber">.J</span>
          </span>
        </div>

        <p className="text-cream/30 text-sm flex items-center gap-1.5">
          Built with <Heart size={13} className="text-coral fill-coral" /> in Chennai, India
        </p>

        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
              className="w-9 h-9 rounded-xl glass-sm flex items-center justify-center text-cream/40 hover:text-amber hover:border-amber/40 transition-all hover:scale-110">
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
