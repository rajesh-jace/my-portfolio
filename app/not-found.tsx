import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-ink flex flex-col items-center justify-center text-center px-6">
      <p className="text-7xl mb-6">🔭</p>
      <h1 className="text-6xl font-extrabold grad-text mb-4" style={{ fontFamily: "var(--font-syne)" }}>404</h1>
      <p className="text-cream/50 text-lg mb-8">This page got lost in the database somewhere...</p>
      <Link href="/"
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber to-coral text-ink font-bold hover:scale-105 transition"
        style={{ fontFamily: "var(--font-syne)" }}>
        Back to Home
      </Link>
    </main>
  );
}
