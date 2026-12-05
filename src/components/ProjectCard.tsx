import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Clock, ExternalLink } from "lucide-react";
import { Github } from "./BrandIcons";
import ProjectShot from "./ProjectShot";
import StatusBadge from "./StatusBadge";
import type { Project } from "../types";

const chip = "rounded-md border border-line bg-bg px-2 py-0.5 text-xs text-muted";
const linkBtn = "inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent";

function Links({ p }: { p: Project }) {
  return (<>
    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className={linkBtn}><Github size={14} /> GitHub<span className="sr-only"> (opens in a new tab)</span></a>}
    {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className={linkBtn}><ExternalLink size={14} /> Live demo<span className="sr-only"> (opens in a new tab)</span></a>}
  </>);
}

export function FeaturedCard({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article className="group grid items-center gap-8 rounded-3xl border border-line bg-surface p-5 md:grid-cols-2 md:gap-10 md:p-8">
      <Link to={`/projects/${p.slug}`} aria-label={`${p.name} details`} className={`motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 ${flip ? "md:order-2" : ""}`}>
        <ProjectShot project={p} />
      </Link>
      <div>
        <div className="flex flex-wrap items-center gap-2"><StatusBadge status={p.status} /><span className="text-sm text-accent">{p.category}</span></div>
        <h3 className="mt-3 text-2xl font-bold md:text-3xl">{p.name}</h3>
        <p className="mt-3 text-muted">{p.summary}</p>
        {(p.highlights.length > 0 || (p.inProgress?.length ?? 0) > 0) && (
          <div className="mt-4">
            {p.highlights.length === 0 && <p className="mb-1.5 text-sm font-medium">In progress</p>}
            <ul className="space-y-1.5 text-sm text-muted">
              {(p.highlights.length > 0 ? p.highlights : p.inProgress ?? []).slice(0, 3).map((h) => (
                <li key={h} className="flex gap-2">{p.highlights.length > 0 ? <Check size={16} className="mt-0.5 shrink-0 text-accent" /> : <Clock size={16} className="mt-0.5 shrink-0 text-muted" />}{h}</li>
              ))}
            </ul>
          </div>
        )}
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className={chip}>{s}</li>)}</ul>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to={`/projects/${p.slug}`} className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-onaccent">View details <ArrowUpRight size={14} /></Link>
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-line bg-surface p-4 motion-safe:transition motion-safe:duration-300 hover:border-accent motion-safe:hover:-translate-y-1">
      <ProjectShot project={p} />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl font-bold">{p.name}</h3><StatusBadge status={p.status} /></div>
      <p className="text-sm text-accent">{p.category}</p>
      <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>
      <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-1.5">
        {p.stack.slice(0, 4).map((s) => <li key={s} className={chip}>{s}</li>)}
        {p.stack.length > 4 && <li className={chip}>+{p.stack.length - 4}</li>}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link to={`/projects/${p.slug}`} className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-onaccent">Details <ArrowUpRight size={14} /></Link>
        <Links p={p} />
      </div>
    </article>
  );
}
