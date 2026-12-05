import { content } from "../types";

interface Props { src?: string; alt?: string; className?: string }

/**
 * Reusable profile image. Pass `src`, or set profile.photo.src in content.json
 * (e.g. "/images/profile/edwin.jpg"). With no photo it shows the EK monogram placeholder.
 */
export default function ProfilePhoto({ src, alt, className = "" }: Props) {
  const photo = content.profile.photo;
  const url = src ?? photo.src;
  const label = alt ?? photo.alt;
  return (
    <figure className={`relative mx-auto w-60 sm:w-72 md:w-80 ${className}`}>
      <div className="glow absolute -inset-10 -z-10" aria-hidden="true" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl ring-1 ring-accent/20">
        {url ? (
          <img src={url} alt={label} width={640} height={800} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
        ) : (
          <div role="img" aria-label="Profile photo placeholder" className="relative grid h-full w-full place-items-center bg-gradient-to-br from-surface via-bg to-surface">
            <div className="grid-bg absolute inset-0" aria-hidden="true" />
            <span className="relative font-display text-7xl font-bold text-accent md:text-8xl">EK</span>
          </div>
        )}
      </div>
      <figcaption className="mt-4 text-center text-sm">
        <span className="font-display font-bold">{content.profile.name}</span>
        <span className="block text-muted">{content.profile.location}</span>
      </figcaption>
    </figure>
  );
}
