import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { ArrowUp, Menu, Moon, Sun, X } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { content } from "../types";

const nav = [["Services", "services"], ["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"], ["Education", "education"], ["Contact", "contact"]];
const { profile } = content;

function useTheme() {
  const [theme, setTheme] = useState<string>(() => document.documentElement.dataset.theme ?? "dark");
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
    setTheme(next);
  };
  return { theme, toggle };
}

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-35% 0px -60% 0px" });
    nav.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : "";
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const { theme, toggle } = useTheme();
  const { pathname, hash, key } = useLocation();
  const active = useActiveSection(pathname === "/");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (hash) { const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 50); return () => clearTimeout(t); }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  const link = (id: string) => `rounded-md px-3 py-2 text-sm transition-colors ${active === id ? "text-ink" : "text-muted hover:text-ink"}`;
  const cta = "inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-onaccent transition-opacity hover:opacity-90";
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-onaccent">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-surface text-sm text-accent">EK</span>
            <span className="hidden sm:inline">Edwin Khayombe</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {nav.map(([label, id]) => (
              <Link key={id} to={`/#${id}`} aria-current={active === id ? "true" : undefined} className={link(id)}>
                {label}
                <span className={`mx-auto mt-0.5 block h-0.5 rounded-full bg-accent transition-all ${active === id ? "w-4" : "w-0"}`} />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/#contact" className={`${cta} hidden sm:inline-flex`}>Hire me</Link>
            <button onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="rounded-md p-2 text-muted hover:text-ink">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu" className="rounded-md p-2 text-muted hover:text-ink lg:hidden">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="grid grid-cols-2 gap-1 border-t border-line px-5 py-3 lg:hidden">
            {nav.map(([label, id]) => <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)} className={link(id)}>{label}</Link>)}
          </nav>
        )}
      </header>
      <main id="main"><Outlet /></main>
      <footer className="relative border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-surface p-7 md:flex-row md:items-center md:p-9">
            <div>
              <h2 className="text-2xl font-bold">Have a project or a role in mind?</h2>
              <p className="mt-1 text-muted">I'm open to employment and freelance work. Tell me what you need.</p>
            </div>
            <Link to="/#contact" className={`${cta} shrink-0 px-6 py-3`}>Hire me</Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-[1.2fr_1fr_auto]">
            <div>
              <p className="font-display text-lg font-bold">{profile.name}</p>
              <p className="mt-2 max-w-xs text-sm text-muted">{profile.title}. Based in {profile.location}.</p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              {nav.map(([label, id]) => <Link key={id} to={`/#${id}`} className="py-1 text-muted hover:text-ink">{label}</Link>)}
            </nav>
            <div className="flex gap-4 md:justify-end">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted hover:text-ink"><Github /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted hover:text-ink"><Linkedin /></a>
            </div>
          </div>
        </div>
        <p className="border-t border-line py-5 text-center text-sm text-muted">© {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Tailwind CSS.</p>
      </footer>
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top" className="fixed bottom-5 right-5 z-40 rounded-full bg-accent p-3 text-onaccent shadow-lg">
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}
