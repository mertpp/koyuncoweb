import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/lib/utils";

// Form pieces from doc/DESIGN.md. Two layouts (visual reference: /design):
// - "stacked" (default): label above, hairline input with the 6px radius, hint or error below.
// - "row": a sheet row like SpecRow. Label on the left, hairline under the row, and a bare
//   control (no box) that reads like the value. The row's hairline turns primary while
//   editing. Used for the garment sheet. Stack several row Fields directly in a flex column.

const controlStyles =
  "w-full rounded-md border border-border bg-background px-space-md py-space-sm text-body-md text-foreground outline-none transition placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 disabled:opacity-50 aria-invalid:border-destructive";

/** Only inside a Field with layout="row": the row draws the hairline and the focus state. */
const bareControlStyles =
  "w-full border-0 bg-transparent p-0 text-body-lg text-foreground outline-none placeholder:text-muted-foreground disabled:text-muted-foreground";

const fieldLayouts = {
  stacked: "flex flex-col gap-space-xs",
  row: "grid grid-cols-1 gap-space-xs border-b border-border py-space-md transition first:border-t focus-within:border-primary md:grid-cols-4 md:items-baseline md:gap-space-md",
};

/** Label + control + hint or error. Pass the control's `id` as `htmlFor`. */
export function Field({
  label,
  htmlFor,
  hint,
  error,
  layout = "stacked",
  children,
  className,
}: {
  label: ReactNode;
  htmlFor: string;
  hint?: ReactNode;
  error?: string;
  layout?: keyof typeof fieldLayouts;
  children: ReactNode;
  className?: string;
}) {
  const message = error ? (
    <p id={`${htmlFor}-error`} className="text-body-sm text-destructive">
      {error}
    </p>
  ) : hint ? (
    <p className="text-body-sm text-muted-foreground">{hint}</p>
  ) : null;

  return (
    <div className={cn(fieldLayouts[layout], className)}>
      <label
        htmlFor={htmlFor}
        className={cn("text-label-sm uppercase text-muted-foreground", error && layout === "row" && "text-destructive")}
      >
        {label}
      </label>
      {layout === "row" ? (
        <div className="flex flex-col gap-space-xs md:col-span-3">
          {children}
          {message}
        </div>
      ) : (
        <>
          {children}
          {message}
        </>
      )}
    </div>
  );
}

/** `bare` only inside Field layout="row". */
export function Input({ bare = false, className, ...props }: ComponentProps<"input"> & { bare?: boolean }) {
  return <input className={cn(bare ? bareControlStyles : controlStyles, className)} {...props} />;
}

/** `bare` only inside Field layout="row". */
export function Textarea({ bare = false, className, ...props }: ComponentProps<"textarea"> & { bare?: boolean }) {
  return (
    <textarea
      className={cn(bare ? bareControlStyles : controlStyles, bare ? "min-h-13 resize-y" : "min-h-32 resize-y", className)}
      {...props}
    />
  );
}

/** Native select, styled like Input. `bare` only inside Field layout="row". */
export function Select({ bare = false, className, ...props }: ComponentProps<"select"> & { bare?: boolean }) {
  return <select className={cn(bare ? bareControlStyles : controlStyles, "appearance-auto", className)} {...props} />;
}
