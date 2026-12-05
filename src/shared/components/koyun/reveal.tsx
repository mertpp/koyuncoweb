"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

import { cn } from "@/shared/lib/utils";

// Quiet motion (doc/DESIGN.md): content fades and lifts once as it enters the screen.
// Off for people who ask the system for reduced motion.

/** True once the element has entered the screen. Never turns false again. */
export function useInView(ref: RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

/** Fades and lifts its content once, as it enters the screen. Off with reduced motion. */
export function Reveal({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref);
  return (
    <div
      ref={ref}
      className={cn(
        "transition duration-1000 ease-out motion-reduce:transition-none",
        shown
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
        className,
      )}
    >
      {children}
    </div>
  );
}
