"use client";

import { useState, type ReactNode } from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/components/ui/collapsible";
import { cn } from "@/shared/lib/utils";

// Secondary content folded away behind a hairline ("Left out", "Archived"). Folds are one of
// the few places where doc/DESIGN.md allows a line; everything else is separated by space.

export function Fold({
  label,
  defaultOpen = false,
  className,
  children,
}: {
  label: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Collapsible
      open={open}
      onOpenChange={(next) => setOpen(next)}
      className={cn("border-t border-border pt-space-lg", className)}
    >
      <CollapsibleTrigger className="flex w-full cursor-pointer items-baseline justify-between text-left">
        <span className="text-label-sm uppercase text-muted-foreground">{label}</span>
        <span aria-hidden className="text-body-lg text-muted-foreground">
          {open ? "−" : "+"}
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-space-lg">{children}</CollapsibleContent>
    </Collapsible>
  );
}
