import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";

// An outfit ("look") as the collection pages show it: one lead photo in portrait and, when
// there is room, a strip of three of its pieces underneath. The lead photo is chosen by the
// backend; this piece only lays it out.

type Photo = { src: string; alt: string };

const frame = "overflow-hidden border border-border bg-surface-container";

/** One outfit: lead photo, optional strip of up to three pieces, optional caption. */
export function LookCard({
  href,
  lead,
  strip,
  caption,
  className,
}: {
  href: string;
  lead: Photo;
  strip?: ReadonlyArray<Photo>;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={cn("group flex flex-col gap-space-xs", className)}>
      <div className={cn("aspect-3/4 rounded-lg", frame)}>
        <img
          className="size-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none"
          src={lead.src}
          alt={lead.alt}
        />
      </div>
      {strip && strip.length > 0 ? (
        <div className="grid grid-cols-3 gap-space-xs">
          {strip.slice(0, 3).map((photo) => (
            <div key={photo.src + photo.alt} className={cn("aspect-square rounded-sm", frame)}>
              <img className="size-full object-cover" src={photo.src} alt={photo.alt} />
            </div>
          ))}
        </div>
      ) : null}
      {caption ? <div className="pt-space-xs">{caption}</div> : null}
    </a>
  );
}

/**
 * Last tile of a row of looks when there are more than fit ("+6 more outfits"), so the row
 * never grows sideways. Same size as a LookCard's lead photo.
 */
export function LookMoreTile({ href, count, label }: { href: string; count: number; label: ReactNode }) {
  return (
    <a
      href={href}
      className="flex aspect-3/4 flex-col justify-end gap-space-xs rounded-lg bg-surface-container-low p-space-md"
    >
      <span className="text-headline-lg">+{count}</span>
      <span className="text-body-sm text-muted-foreground">{label}</span>
    </a>
  );
}
