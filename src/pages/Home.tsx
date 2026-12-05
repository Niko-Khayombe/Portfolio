import { useEffect, useState, type FormEvent } from "react";
import { Award, Briefcase, Code2, Database, Download, GraduationCap, Globe, Headset, Layers, LayoutGrid, Lightbulb, Loader2, Mail, Monitor, Phone, Puzzle, Server, Users, Workflow, Wrench, CheckCircle2, AlertCircle, ArrowRight, type LucideIcon } from "lucide-react";
import { content } from "../types";
import ProfilePhoto from "../components/ProfilePhoto";
import Reveal from "../components/Reveal";
import { FeaturedCard, ProjectCard } from "../components/ProjectCard";
import { Github, Linkedin } from "../components/BrandIcons";

const { profile, offerings, skills, projects, experience, education, certifications } = content;
const offerIcons: Record<string, LucideIcon> = { layers: Layers, server: Server, database: Database, puzzle: Puzzle, headset: Headset, globe: Globe, briefcase: Briefcase, code: Code2, workflow: Workflow, lightbulb: Lightbulb };
const icons: Record<string, LucideIcon> = { layout: LayoutGrid, server: Server, database: Database, wrench: Wrench, monitor: Monitor, users: Users };
const btn = "inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90";

function Section({ id, title, intro, band = false, children }: { id: string; title: string; intro?: string; band?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`relative ${band ? "bg-surface/40" : ""}`}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" aria-hidden="true" />
      <Reveal className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <span className="mb-4 block h-1 w-10 rounded-full bg-accent" aria-hidden="true" />
        <h2 id={`${id}-h`} className="text-3xl font-bold md:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </Reveal>
    </section>
  );
}

function Typed() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return <span className="inline-block min-h-[1.75rem] text-accent"><span key={i} className="swap inline-block">{profile.roles[i]}</span><span className="caret" aria-hidden="true">|</span></span>;
}

function Hero() {
  return (
    <section aria-labelledby="hero-h" className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="glow absolute -left-40 -top-40 h-[34rem] w-[34rem]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-28">
        <div className="hero-in">
          <p className="font-display text-lg md:text-xl"><span className="text-muted">Edwin Khayombe · </span><Typed /></p>
          <h1 id="hero-h" className="mt-4 text-4xl font-bold sm:text-5xl md:text-6xl">{profile.headline}</h1>
          <p className="mt-4 font-display text-lg text-ink/90 md:text-xl">{profile.subline}</p>
          <p className="mt-4 max-w-xl text-muted md:text-lg">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-accent text-onaccent`}>Explore My Work <ArrowRight size={16} /></a>
            <a href="#contact" className={`${btn} border border-accent/60 text-ink hover:bg-accent/10`}><Mail size={16} /> Hire Me</a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-muted">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hover:text-ink"><Github /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hover:text-ink"><Linkedin /></a>
            <a href="/Edwin-Khayombe-CV.pdf" download className="inline-flex items-center gap-1.5 text-sm hover:text-ink"><Download size={15} /> Download CV</a>
          </div>
        </div>
        <ProfilePhoto />
      </div>
    </section>
  );
}

function Services() {
  return (
    <Section id="services" title="How I can help" intro="Whether you're hiring for a team or need something built, here is what I offer.">
      <div className="grid gap-6 lg:grid-cols-2">
        {offerings.map((o) => (
          <div key={o.id} className="rounded-3xl border border-line bg-surface p-6 md:p-8">
            <h3 className="text-xl font-bold md:text-2xl">{o.title}</h3>
            <p className="mt-1 text-sm text-muted">{o.intro}</p>
            <ul className="mt-6 space-y-5">
              {o.items.map((it) => { const Icon = offerIcons[it.icon] ?? Code2; return (
                <li key={it.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-bg text-accent"><Icon size={18} /></span>
                  <div><h4 className="font-display font-bold">{it.title}</h4><p className="text-sm text-muted">{it.text}</p></div>
                </li>); })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about" title="About me" band>
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="max-w-prose space-y-4 text-muted">{profile.bio.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="space-y-6">
          <div><h3 className="text-lg font-bold">Technical interests</h3>
            <ul className="mt-2 list-inside list-disc text-muted">{profile.interests.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h3 className="text-lg font-bold">How I work</h3><p className="mt-2 text-muted">{profile.philosophy}</p></div>
          <a href="/Edwin-Khayombe-CV.pdf" download className={`${btn} bg-accent text-onaccent`}><Download size={16} /> Download CV (PDF)</a>
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Grouped by area. I list what I have used, without rating myself on a scale.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => { const Icon = icons[s.icon] ?? Wrench; return (
          <div key={s.category} className="rounded-2xl border border-line bg-surface p-6 transition-colors motion-safe:duration-300 hover:border-accent hover:bg-surface/80">
            <div className="flex items-center gap-3"><Icon className="text-accent" size={20} /><h3 className="text-lg font-bold">{s.category}</h3></div>
            <ul className="mt-4 flex flex-wrap gap-2">{s.items.map((it) => <li key={it} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{it}</li>)}</ul>
          </div>); })}
      </div>
    </Section>
  );
}

const filters = ["All", "Frontend", "Full-Stack", "Backend", "Business Applications"];

function Projects() {
  const [active, setActive] = useState("All");
  const shown = projects.filter((p) => active === "All" || p.tags.includes(active));
  const featured = shown.filter((p) => p.featured);
  const others = shown.filter((p) => !p.featured);
  return (
    <Section id="projects" title="Projects" band intro="Real builds, labelled by status. Where a project is still in progress, only finished work is listed.">
      <div role="group" aria-label="Filter projects" className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {filters.map((f) => (
          <button key={f} aria-pressed={active === f} onClick={() => setActive(f)}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition-colors ${active === f ? "border-accent bg-accent text-onaccent" : "border-line text-muted hover:text-ink"}`}>{f}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} projects shown</p>
      {featured.length > 0 && <div className="space-y-6">{featured.map((p, i) => <FeaturedCard key={p.slug} p={p} flip={i % 2 === 1} />)}</div>}
      {others.length > 0 && <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{others.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>}
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative ml-2 space-y-10 border-l border-line pl-8">
        {experience.map((e) => (
          <li key={e.role} className="relative">
            <span className="absolute -left-[2.45rem] top-2 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
            <h3 className="text-xl font-bold">{e.role}</h3>
            <p className="text-accent">{e.org}</p>
            <p className="text-sm text-muted">{e.period}</p>
            <ul className="mt-3 list-inside list-disc space-y-1 text-muted">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education and certifications" band>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          {education.map((e) => (
            <div key={e.school} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
              <GraduationCap className="mt-1 shrink-0 text-accent" />
              <div><h3 className="font-bold">{e.school}</h3>{e.period && <p className="text-sm text-muted">{e.period}</p>}<p className="mt-1 text-sm text-muted">{e.detail}</p></div>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {certifications.map((c) => (
            <div key={c.name} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
              <Award className="mt-1 shrink-0 text-accent" />
              <div><h3 className="font-bold">{c.name}</h3><p className="text-sm text-muted">{c.issuer}</p>
                <a href={c.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-accent underline">View certificate</a></div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

type Status = "idle" | "loading" | "success" | "error";
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Contact() {
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};
    if (v.name.trim().length < 2) e.name = "Enter your name.";
    if (!emailRe.test(v.email.trim())) e.email = "Enter a valid email address.";
    if (v.subject.trim().length < 3) e.subject = "Enter a subject (at least 3 characters).";
    if (v.message.trim().length < 10) e.message = "Write a message of at least 10 characters.";
    return e;
  };

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(); setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("loading"); setMsg("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "The message could not be sent.");
      setStatus("success"); setMsg("Message sent. I'll reply by email."); setV({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (err) {
      setStatus("error"); setMsg(`${err instanceof Error ? err.message : "The message could not be sent."} You can email ${profile.email} directly.`);
    }
  }

  const field = (key: "name" | "email" | "subject" | "message", label: string, type = "text") => {
    const cls = "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-ink";
    return (
      <div>
        <label htmlFor={key} className="text-sm font-medium">{label}</label>
        {key === "message"
          ? <textarea id={key} rows={5} value={v[key]} onChange={(e) => setV({ ...v, [key]: e.target.value })} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-e` : undefined} className={cls} />
          : <input id={key} type={type} value={v[key]} onChange={(e) => setV({ ...v, [key]: e.target.value })} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-e` : undefined} className={cls} />}
        {errors[key] && <p id={`${key}-e`} className="mt-1 text-sm text-[var(--bad)]">{errors[key]}</p>}
      </div>
    );
  };

  const item = "flex items-center gap-3 text-muted hover:text-ink";
  return (
    <Section id="contact" title="Contact me" intro="Have a project, a role or a question? Send a message and I'll reply by email.">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <ul className="space-y-4">
          <li><a className={item} href={`mailto:${profile.email}`}><Mail size={18} className="text-accent" />{profile.email}</a></li>
          <li><a className={item} href={`tel:${profile.phone}`}><Phone size={18} className="text-accent" />{profile.phone}</a></li>
          <li><a className={item} href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} className="text-accent" />LinkedIn</a></li>
          <li><a className={item} href={profile.github} target="_blank" rel="noreferrer"><Github size={18} className="text-accent" />GitHub</a></li>
        </ul>
        <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-line bg-surface p-6">
          {field("name", "Name")}{field("email", "Email", "email")}{field("subject", "Subject")}{field("message", "Message")}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.website} onChange={(e) => setV({ ...v, website: e.target.value })} className="absolute -left-[9999px]" />
          <button type="submit" disabled={status === "loading"} className={`${btn} bg-accent text-onaccent disabled:opacity-60`}>
            {status === "loading" ? <><Loader2 size={16} className="animate-spin" /> Sending</> : "Send message"}
          </button>
          <div role="status" aria-live="polite">
            {status === "success" && <p className="flex items-center gap-2 text-[var(--ok)]"><CheckCircle2 size={16} />{msg}</p>}
            {status === "error" && <p className="flex items-start gap-2 text-[var(--bad)]"><AlertCircle size={16} className="mt-1 shrink-0" />{msg}</p>}
          </div>
        </form>
      </div>
    </Section>
  );
}

export default function Home() {
  return <><Hero /><Services /><About /><Skills /><Projects /><Experience /><Education /><Contact /></>;
}
