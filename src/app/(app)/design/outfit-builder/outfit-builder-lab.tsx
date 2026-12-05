"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type DragEvent } from "react";

import { Button, buttonStyles } from "@/shared/components/koyun/button";
import { ImageBadge } from "@/shared/components/koyun/card";
import { Drawer } from "@/shared/components/koyun/drawer";
import { Chip } from "@/shared/components/koyun/garment-grid";
import { Eyebrow } from "@/shared/components/koyun/layout";
import { cn } from "@/shared/lib/utils";

import { Board, useMediaQuery } from "./board";
import {
  OCCASIONS,
  PIECES,
  SLOTS,
  SLOT_BY_KEY,
  TABS,
  simulateProposal,
  simulateReading,
  type Occasion,
  type Outfit,
  type Piece,
  type SlotKey,
} from "./sample-outfit";

// Outfit builder design lab. Sample data only (see sample-outfit.ts): the pieces, the
// proposal, the reading and the fit score all come from the backend in the real app.
//
// Layout: a top bar (back link, outfit name, Save), the board, and on desktop a 400px rail
// on the right (occasion, "Let Koyun start", pieces). On mobile (< 1024px) nothing scrolls:
// the rail is replaced by a dock at the bottom, and tapping a slot opens a bottom sheet with
// that category.
//
// This lab lives in /design, outside the (shell) route group, so it fills the whole screen
// (h-svh). The real route will live inside (shell), where desktop has a left sidebar menu and
// mobile a bottom nav bar. The board already sizes itself from its own container, not from
// the window, so it will keep working there; only h-svh below has to change.

// How long the fake "thinking" lasts and the gap between pieces landing, in milliseconds.
const THINKING_MS = 1200;
const LAND_STAGGER_MS = 220;
// Save is enabled from this many pieces. Backend gap (J3 contract): save outfit (and its rules).
const MIN_PIECES_TO_SAVE = 3;

export function OutfitBuilderLab() {
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const [title, setTitle] = useState("Untitled look");
  const [titleTouched, setTitleTouched] = useState(false);
  const [occasion, setOccasion] = useState<Occasion>("Office");
  const [tab, setTab] = useState<SlotKey | "all">("all");
  const [outfit, setOutfit] = useState<Outfit>({});
  const [locked, setLocked] = useState<SlotKey[]>([]);
  const [landTicks, setLandTicks] = useState<Partial<Record<SlotKey, number>>>({});
  const [thinking, setThinking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [shuffles, setShuffles] = useState(0);
  // Slot outlined while a piece from the rail is being dragged.
  const [dragTarget, setDragTarget] = useState<SlotKey | null>(null);
  // Mobile: which slot the bottom sheet is open for (null = closed).
  const [sheetSlot, setSheetSlot] = useState<SlotKey | null>(null);

  // Pending timers (thinking, staggered landing, sheet close), cleared on unmount.
  const timersRef = useRef<number[]>([]);
  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  const later = (run: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(run, ms));
  };

  // Backend gap (J3 contract): live reading of the outfit (title, text, fit 0–5).
  const reading = simulateReading(outfit);
  const pieceCount = Object.values(outfit).filter((id) => id !== undefined).length;
  const usedIds = new Set(Object.values(outfit));

  const place = (key: SlotKey, pieceId: number) => {
    setOutfit((current) => ({ ...current, [key]: pieceId }));
    setLandTicks((current) => ({ ...current, [key]: (current[key] ?? 0) + 1 }));
  };

  const clear = (key: SlotKey) => {
    setOutfit((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    setLocked((current) => current.filter((k) => k !== key));
  };

  const toggleLock = (key: SlotKey) =>
    setLocked((current) => (current.includes(key) ? current.filter((k) => k !== key) : [...current, key]));

  // "Let Koyun start" and "Reshuffle": the slots shimmer, then the pieces land one by one.
  // Locked slots are kept. Backend gap (J3 contract): proposal from occasion + collection +
  // locked pieces, fast or streamed; here it is a fixed sample answer.
  const generate = (shuffle: number) => {
    const proposal = simulateProposal(occasion, shuffle);
    setThinking(true);
    setBusy(true);
    later(() => {
      setThinking(false);
      const order = SLOTS.map((slot) => slot.key).filter((key) => !locked.includes(key));
      order.forEach((key, index) => later(() => place(key, proposal[key]), index * LAND_STAGGER_MS));
      later(() => setBusy(false), order.length * LAND_STAGGER_MS);
      if (!titleTouched) {
        setTitle(`${occasion} look`);
      }
    }, THINKING_MS);
  };

  const start = () => {
    setShuffles(0);
    generate(0);
  };
  const reshuffle = () => {
    const next = shuffles + 1;
    setShuffles(next);
    generate(next);
  };

  const chooseSlot = (key: SlotKey) => {
    if (isMobile) {
      setSheetSlot(key);
    } else {
      setTab(key);
    }
  };

  const pickFromSheet = (piece: Piece) => {
    place(piece.category, piece.id);
    // A short pause so the person sees the piece land before the sheet goes.
    later(() => setSheetSlot(null), 150);
  };

  const startButtons = (
    <div className={cn("gap-space-sm", isMobile ? "grid grid-cols-2" : "flex")}>
      <Button onClick={start} disabled={busy} className="flex-1">
        Let Koyun start
      </Button>
      <Button variant="secondary" onClick={reshuffle} disabled={busy || pieceCount === 0} title="Keeps locked pieces">
        Reshuffle
      </Button>
    </div>
  );

  const occasionChips = (
    <div
      role="group"
      aria-label="What's it for?"
      className={cn("flex gap-space-xs", isMobile ? "overflow-x-auto" : "flex-wrap")}
    >
      {OCCASIONS.map((name) => (
        <Chip key={name} selected={name === occasion} onClick={() => setOccasion(name)} className="rounded-full">
          {name}
        </Chip>
      ))}
    </div>
  );

  return (
    <div className="flex h-svh flex-col">
      <header
        className={cn(
          "flex items-center justify-between gap-space-md border-b border-border",
          isMobile ? "px-space-md py-space-sm" : "px-space-lg py-space-md",
        )}
      >
        <Link href="/design" className={buttonStyles("link")}>
          ← Quiet Utility
        </Link>
        <div className="flex min-w-0 flex-col items-center">
          <Eyebrow>New outfit</Eyebrow>
          <input
            value={title}
            aria-label="Outfit name"
            onChange={(event) => {
              setTitle(event.target.value);
              setTitleTouched(true);
            }}
            className={cn(
              "min-w-0 bg-transparent text-center text-primary-deep outline-none focus:underline focus:decoration-outline-variant focus:underline-offset-6",
              isMobile ? "w-36 text-headline-sm font-normal" : "w-56 text-headline-md",
            )}
          />
        </div>
        <Button
          disabled={pieceCount < MIN_PIECES_TO_SAVE}
          className={isMobile ? "px-space-md py-space-sm" : undefined}
        >
          Save outfit
        </Button>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1">
          <Board
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            outfit={outfit}
            locked={locked}
            landTicks={landTicks}
            thinking={thinking}
            highlighted={sheetSlot ?? dragTarget}
            reading={reading}
            onPlace={place}
            onToggleLock={toggleLock}
            onClear={clear}
            onChoose={chooseSlot}
          />
        </div>

        {isMobile ? null : (
          <aside className="flex min-h-0 w-100 shrink-0 flex-col border-l border-border bg-background">
            <div className="flex flex-col gap-space-md border-b border-border p-space-lg">
              <Eyebrow>What&apos;s it for?</Eyebrow>
              {occasionChips}
              {startButtons}
              <span className="text-body-sm text-muted-foreground">Reshuffle keeps the pieces you locked.</span>
            </div>

            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex gap-space-md overflow-x-auto px-space-lg pt-space-md">
                {TABS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={tab === option.value}
                    onClick={() => setTab(option.value)}
                    className={cn(
                      "whitespace-nowrap border-b-2 pb-space-sm pt-space-xs text-label-md transition-colors",
                      tab === option.value
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {/* Backend gap (J3 contract): the rail ranked by fit with the current outfit. */}
              <div className="grid flex-1 grid-cols-3 content-start gap-space-md overflow-auto px-space-lg pb-space-lg pt-space-md">
                {PIECES.filter((piece) => tab === "all" || piece.category === tab).map((piece) => (
                  <PieceTile
                    key={piece.id}
                    piece={piece}
                    used={usedIds.has(piece.id)}
                    onClick={() => place(piece.category, piece.id)}
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", String(piece.id));
                      setDragTarget(piece.category);
                    }}
                    onDragEnd={() => setDragTarget(null)}
                  />
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>

      {isMobile ? (
        <div className="flex flex-col gap-space-sm border-t border-border bg-background px-space-md py-space-sm">
          {occasionChips}
          {startButtons}
        </div>
      ) : null}

      {/* Mobile: one category in one horizontal row; picking lands the piece and closes. */}
      <Drawer
        side="bottom"
        title={sheetSlot ? SLOT_BY_KEY[sheetSlot].label : "Choose a piece"}
        open={isMobile && sheetSlot !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSheetSlot(null);
          }
        }}
      >
        <div className="flex snap-x snap-mandatory gap-space-sm overflow-x-auto py-space-xs">
          {PIECES.filter((piece) => piece.category === sheetSlot).map((piece) => (
            <PieceTile
              key={piece.id}
              piece={piece}
              current={sheetSlot !== null && outfit[sheetSlot] === piece.id}
              className="w-26 shrink-0 snap-start"
              onClick={() => pickFromSheet(piece)}
            />
          ))}
        </div>
      </Drawer>
    </div>
  );
}

/**
 * One piece in the rail or the sheet: photo with its role, then the name. Click places it in
 * its slot; on desktop it can also be dragged onto the board (HTML drag and drop).
 */
function PieceTile({
  piece,
  used = false,
  current = false,
  className,
  onClick,
  onDragStart,
  onDragEnd,
}: {
  piece: Piece;
  used?: boolean;
  current?: boolean;
  className?: string;
  onClick: () => void;
  onDragStart?: (event: DragEvent<HTMLButtonElement>) => void;
  onDragEnd?: () => void;
}) {
  const draggable = onDragStart !== undefined;

  return (
    <button
      type="button"
      draggable={draggable}
      onClick={onClick}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      aria-label={`${piece.name}, ${piece.brand}. Place in ${SLOT_BY_KEY[piece.category].label}`}
      className={cn(
        "group flex flex-col gap-space-xs text-left",
        draggable ? "cursor-grab active:cursor-grabbing" : "cursor-pointer",
        used && "opacity-35",
        className,
      )}
    >
      <span
        className={cn(
          "relative block aspect-3/4 overflow-hidden rounded-lg bg-surface-container ring-1 ring-border transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none",
          current && "ring-2 ring-primary",
        )}
      >
        <img src={piece.src} alt="" draggable={false} className="size-full object-cover" />
        <ImageBadge corner="bottom-left">{piece.role}</ImageBadge>
      </span>
      <span className="text-body-sm text-foreground">{piece.name}</span>
    </button>
  );
}
