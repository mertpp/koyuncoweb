"use client";

import type { ReactElement, ReactNode } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/components/ui/sheet";
import { cn } from "@/shared/lib/utils";

// A panel over the page, in KoyunCo styling, on top of the headless Sheet in ui/sheet.tsx.
// side="right": a working panel on desktop ("Add pieces" to a collection).
// side="bottom": a short panel on mobile that keeps the page visible above it (pick a piece
// in the outfit builder).
// Either controlled (open + onOpenChange) or opened by its own `trigger` element.

const sides = {
  right: "bg-background data-[side=right]:w-full data-[side=right]:sm:max-w-md",
  bottom: "max-h-4/5 rounded-t-xl bg-background",
} as const;

export function Drawer({
  side = "right",
  title,
  description,
  trigger,
  open,
  onOpenChange,
  footer,
  className,
  children,
}: {
  side?: keyof typeof sides;
  title: ReactNode;
  description?: ReactNode;
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}>
      {trigger ? <SheetTrigger render={trigger} /> : null}
      <SheetContent side={side} className={cn("gap-0", sides[side], className)}>
        <SheetHeader className="gap-space-xs p-space-lg pr-space-xl">
          <SheetTitle className="font-heading text-headline-sm font-normal">{title}</SheetTitle>
          {description ? (
            <SheetDescription className="text-body-sm">{description}</SheetDescription>
          ) : null}
        </SheetHeader>
        <div className="min-h-0 flex-1 overflow-y-auto px-space-lg pb-space-lg">{children}</div>
        {footer ? (
          <SheetFooter className="border-t border-border p-space-lg">{footer}</SheetFooter>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
