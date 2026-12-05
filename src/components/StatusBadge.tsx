const tones: Record<string, string> = {
  "In development": "border-[var(--warn)]/50 text-[var(--warn)] [--dot:var(--warn)]",
  "Portfolio project": "border-accent2/50 text-accent2 [--dot:var(--accent-2)]",
  "Completed build": "border-[var(--ok)]/50 text-[var(--ok)] [--dot:var(--ok)]",
  Completed: "border-[var(--ok)]/50 text-[var(--ok)] [--dot:var(--ok)]",
  Concept: "border-line text-muted [--dot:var(--muted)]",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[status] ?? tones.Concept}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--dot)]" aria-hidden="true" />{status}
    </span>
  );
}
