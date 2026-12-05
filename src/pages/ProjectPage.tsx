import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock, Cpu, ExternalLink, Info } from "lucide-react";
import { Github } from "../components/BrandIcons";
import ProjectShot from "../components/ProjectShot";
import StatusBadge from "../components/StatusBadge";
import { content } from "../types";
import NotFound from "./NotFound";

const { projects } = content;
const card = "rounded-2xl border border-line bg-surface p-5";
const h2 = "text-2xl font-bold";

export default function ProjectPage() {
  const { slug } = useParams();
  const idx = projects.findIndex((x) => x.slug === slug);
  const p = projects[idx];
  useEffect(() => { document.title = p ? `${p.name} | Edwin Khayombe` : "Page not found | Edwin Khayombe"; }, [p]);
  if (!p) return <NotFound />;
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const extra = p.screenshots.slice(1);
  const inProgress = p.inProgress ?? [];
  const architecture = p.architecture ?? [];
  const btn = "inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold";

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <header className="mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3"><StatusBadge status={p.status} /><span className="text-accent">{p.category}</span></div>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">{p.name}</h1>
        <p className="mt-4 text-lg text-muted">{p.summary}</p>
      </header>

      <div className="mt-10"><ProjectShot project={p} eager /></div>
      {extra.length > 0 && <div className="mt-4 grid gap-4 sm:grid-cols-2">{extra.map((_, i) => <ProjectShot key={i} project={p} index={i + 1} />)}</div>}

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="max-w-prose space-y-10">
          <section aria-labelledby="overview"><h2 id="overview" className={h2}>Overview</h2><p className="mt-3 text-muted">{p.details}</p>
            {p.status === "In development" && (
              <p className="mt-5 flex gap-3 rounded-xl border border-[var(--warn)]/40 p-4 text-sm text-muted"><Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--warn)]" />This project is under active development. A feature is listed as implemented only once it is built and verified.</p>
            )}
          </section>
          {p.problem && <section aria-labelledby="problem"><h2 id="problem" className={h2}>The problem</h2><p className="mt-3 text-muted">{p.problem}</p></section>}
          {p.highlights.length > 0 && (
            <section aria-labelledby="features"><h2 id="features" className={h2}>Implemented features</h2>
              <ul className="mt-4 space-y-3">{p.highlights.map((h) => <li key={h} className="flex gap-3 text-muted"><Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-accent" />{h}</li>)}</ul></section>
          )}
          {inProgress.length > 0 && (
            <section aria-labelledby="progress"><h2 id="progress" className={h2}>{p.highlights.length > 0 ? "Still in progress" : "Scope and progress"}</h2>
              <p className="mt-3 text-sm text-muted">{p.highlights.length > 0 ? "" : "These areas are planned or under development and are not claimed as finished."}</p>
              <ul className="mt-3 space-y-3">{inProgress.map((h) => <li key={h} className="flex gap-3 text-muted"><Clock size={18} aria-hidden="true" className="mt-1 shrink-0" />{h}</li>)}</ul></section>
          )}
          {architecture.length > 0 && (
            <section aria-labelledby="arch"><h2 id="arch" className={h2}>Architecture and technical decisions</h2>
              <ul className="mt-4 space-y-3">{architecture.map((h) => <li key={h} className="flex gap-3 text-muted"><Cpu size={18} aria-hidden="true" className="mt-1 shrink-0 text-accent" />{h}</li>)}</ul></section>
          )}
        </div>
        <aside aria-label="Project information" className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className={card}><h2 className="text-sm font-bold">Status</h2><div className="mt-3"><StatusBadge status={p.status} /></div></div>
          <div className={card}><h2 className="text-sm font-bold">Technology</h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="rounded-md border border-line bg-bg px-2 py-0.5 text-xs text-muted">{s}</li>)}</ul></div>
          <div className={card}><h2 className="text-sm font-bold">Links</h2>
            <div className="mt-3 space-y-2">
              {p.repo ? <a href={p.repo} target="_blank" rel="noreferrer" className={`${btn} bg-accent text-onaccent`}><Github size={16} /> View repository<span className="sr-only"> (opens in a new tab)</span></a> : <p className="text-sm text-muted">Repository link not published yet.</p>}
              {p.demo ? <a href={p.demo} target="_blank" rel="noreferrer" className={`${btn} border border-line`}><ExternalLink size={16} aria-hidden="true" /> Live demo<span className="sr-only"> (opens in a new tab)</span></a> : <p className="text-sm text-muted">No live demo available.</p>}
            </div></div>
        </aside>
      </div>

      <nav aria-label="More projects" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        <Link to={`/projects/${prev.slug}`} className="rounded-xl border border-line p-4 hover:border-accent"><span className="flex items-center gap-1 text-xs text-muted"><ArrowLeft size={14} aria-hidden="true" /> Previous</span><span className="font-display font-bold">{prev.name}</span></Link>
        <Link to={`/projects/${next.slug}`} className="rounded-xl border border-line p-4 text-right hover:border-accent"><span className="flex items-center justify-end gap-1 text-xs text-muted">Next <ArrowRight size={14} aria-hidden="true" /></span><span className="font-display font-bold">{next.name}</span></Link>
      </nav>
    </article>
  );
}
