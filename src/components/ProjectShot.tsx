import { ImageOff } from "lucide-react";
import type { Project } from "../types";

/** Browser-style frame for genuine screenshots. With none added it says so plainly; it never draws a fake UI. */
export default function ProjectShot({ project, index = 0, eager = false, className = "" }: { project: Project; index?: number; eager?: boolean; className?: string }) {
  const shot = project.screenshots[index];
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-bg shadow-lg ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-3 h-4 flex-1 rounded bg-bg" />
      </div>
      <div className="aspect-[16/10] w-full">
        {shot ? (
          <img src={shot.src} alt={shot.alt} width={1280} height={800} loading={eager ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover object-top" />
        ) : (
          <div role="img" aria-label={`Screenshot of ${project.name} not added yet`} className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_60%)] p-4 text-center">
            <div><ImageOff className="mx-auto text-muted" size={26} strokeWidth={1.5} /><p className="mt-2 font-display text-sm font-bold">{project.name}</p><p className="text-xs text-muted">Screenshot coming soon</p></div>
          </div>
        )}
      </div>
    </div>
  );
}
