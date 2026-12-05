"use client";

import { Lock, LockOpen, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type DragEvent,
  type PointerEvent,
  type Ref,
} from "react";

import { Eyebrow } from "@/shared/components/koyun/layout";
import { cn } from "@/shared/lib/utils";

import {
  LINKS,
  SLOTS,
  SLOT_BY_KEY,
  pieceById,
  type Outfit,
  type Reading,
  type SlotDef,
  type SlotKey,
} from "./sample-outfit";

// The board of the outfit builder: five slots on a dotted stage, lines between them and the
// "How it reads" card. It sizes itself from its own container (ResizeObserver), never from
// the window, so it keeps working once it sits next to the app's sidebar or above the
// mobile bottom nav.
//
// What lives here is only layout and gestures: where a card sits, dragging it around,
// dropping a piece on it. Every decision about the outfit comes in through props.

const EASE = "cubic-bezier(.2,.7,.2,1)";

/** True while a CSS media query matches. Subscribes to changes and cleans up on unmount. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    // On the server there is no window: assume desktop and full motion.
    () => false,
  );
}

type Point = { x: number; y: number };
type BoardSize = { width: number; height: number; readingHeight: number };

/** Mobile layout: two rows of cards below the reading card, sized from the real board. */
function mobileGeometry(size: BoardSize) {
  const { width, height, readingHeight } = size;
  if (height === 0) {
    return null;
  }
  const top = Math.max(64, readingHeight - 8);
  const gap = 12;
  const caption = 52;
  const row = (height - top - gap * 2) / 2;
  const cardWidth = Math.max(72, Math.min(width * 0.34, ((row - caption) * 3) / 4));
  return {
    cardWidth,
    row1: ((top + row / 2) / height) * 100,
    row2: ((top + gap + row * 1.5) / height) * 100,
  };
}

/** Where the user is dragging a card, measured when the pointer went down. */
type DragStart = {
  key: SlotKey;
  pointerX: number;
  pointerY: number;
  startX: number;
  startY: number;
  boardWidth: number;
  boardHeight: number;
  halfWidth: number;
  halfHeight: number;
  moved: boolean;
};

export function Board({
  isMobile,
  reducedMotion,
  outfit,
  locked,
  landTicks,
  thinking,
  highlighted,
  reading,
  onPlace,
  onToggleLock,
  onClear,
  onChoose,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  outfit: Outfit;
  locked: readonly SlotKey[];
  /** Goes up by one each time a piece lands in a slot: it plays the landing animation. */
  landTicks: Partial<Record<SlotKey, number>>;
  thinking: boolean;
  /** Slot to outline: the target of a drag from the rail, or the slot the sheet is for. */
  highlighted: SlotKey | null;
  reading: Reading;
  onPlace: (key: SlotKey, pieceId: number) => void;
  onToggleLock: (key: SlotKey) => void;
  onClear: (key: SlotKey) => void;
  /** Click on a slot: desktop jumps the rail to its category, mobile opens the sheet. */
  onChoose: (key: SlotKey) => void;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const readingRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<BoardSize>({ width: 0, height: 0, readingHeight: 0 });

  // Where the user moved each card, kept apart for desktop ("d:outer") and mobile ("m:outer").
  const [custom, setCustom] = useState<Record<string, Point>>({});
  const [moving, setMoving] = useState<SlotKey | null>(null);
  const [over, setOver] = useState<SlotKey | null>(null);
  const dragRef = useRef<DragStart | null>(null);
  // The click that follows a drag must not open the slot.
  const justMovedRef = useRef<SlotKey | null>(null);

  // Measure the board and the reading card whenever either changes size.
  useEffect(() => {
    const board = boardRef.current;
    const readingCard = readingRef.current;
    if (!board || !readingCard) {
      return;
    }
    const measure = () =>
      setSize({
        width: board.clientWidth,
        height: board.clientHeight,
        readingHeight: readingCard.offsetHeight,
      });
    const observer = new ResizeObserver(measure);
    observer.observe(board);
    observer.observe(readingCard);
    return () => observer.disconnect();
  }, []);

  const geometry = isMobile ? mobileGeometry(size) : null;
  const customKey = (key: SlotKey) => `${isMobile ? "m" : "d"}:${key}`;

  const positionOf = (slot: SlotDef): Point => {
    const moved = custom[customKey(slot.key)];
    if (moved) {
      return moved;
    }
    if (!isMobile) {
      return slot.desktop;
    }
    if (!geometry) {
      return slot.mobile;
    }
    const y =
      slot.key === "extra"
        ? (geometry.row1 + geometry.row2) / 2
        : slot.mobile.y < 50
          ? geometry.row1
          : geometry.row2;
    return { x: slot.mobile.x, y };
  };

  const positions: Record<SlotKey, Point> = {
    outer: positionOf(SLOT_BY_KEY.outer),
    top: positionOf(SLOT_BY_KEY.top),
    bottom: positionOf(SLOT_BY_KEY.bottom),
    shoes: positionOf(SLOT_BY_KEY.shoes),
    extra: positionOf(SLOT_BY_KEY.extra),
  };

  // --- Moving a card around the board (pointer events: mouse, touch and pen alike) ---

  const handlePointerDown = (key: SlotKey, event: PointerEvent<HTMLDivElement>) => {
    // The lock and clear buttons keep their own click.
    if (event.target instanceof Element && event.target.closest("[data-slot-action]")) {
      return;
    }
    const board = boardRef.current;
    const slotElement = event.currentTarget.parentElement;
    if (!board || !slotElement) {
      return;
    }
    event.preventDefault();
    const rect = board.getBoundingClientRect();
    const start = positions[key];
    dragRef.current = {
      key,
      pointerX: event.clientX,
      pointerY: event.clientY,
      startX: start.x,
      startY: start.y,
      boardWidth: rect.width,
      boardHeight: rect.height,
      halfWidth: slotElement.offsetWidth / 2,
      halfHeight: slotElement.offsetHeight / 2,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) {
      return;
    }
    const dx = event.clientX - drag.pointerX;
    const dy = event.clientY - drag.pointerY;
    // Under 6px it is still a click, not a drag.
    if (!drag.moved && Math.hypot(dx, dy) < 6) {
      return;
    }
    if (!drag.moved) {
      drag.moved = true;
      setMoving(drag.key);
    }
    // Keep the whole card inside the board.
    const hw = (drag.halfWidth / drag.boardWidth) * 100;
    const hh = (drag.halfHeight / drag.boardHeight) * 100;
    const x = Math.min(100 - hw, Math.max(hw, drag.startX + (dx / drag.boardWidth) * 100));
    const y = Math.min(100 - hh, Math.max(hh, drag.startY + (dy / drag.boardHeight) * 100));
    const keyName = customKey(drag.key);
    setCustom((previous) => ({ ...previous, [keyName]: { x, y } }));
  };

  const handlePointerEnd = () => {
    const drag = dragRef.current;
    if (!drag) {
      return;
    }
    if (drag.moved) {
      setMoving(null);
      justMovedRef.current = drag.key;
      // Cleared right after the click event that the browser fires on release.
      window.setTimeout(() => {
        justMovedRef.current = null;
      }, 0);
    }
    dragRef.current = null;
  };

  const handleChoose = (key: SlotKey) => {
    if (justMovedRef.current === key) {
      return;
    }
    onChoose(key);
  };

  // --- Dropping a piece dragged from the rail ---

  const handleDrop = (key: SlotKey, event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setOver(null);
    const piece = pieceById(Number(event.dataTransfer.getData("text/plain")));
    if (!piece) {
      return;
    }
    if (piece.category !== key) {
      // Wrong slot: a short shake (Web Animations API, no new CSS keyframes needed).
      if (!reducedMotion) {
        event.currentTarget.animate(
          [
            { transform: "translateX(-6px)" },
            { transform: "translateX(6px)" },
            { transform: "none" },
          ],
          { duration: 260 },
        );
      }
      return;
    }
    onPlace(key, piece.id);
  };

  return (
    <section
      className="relative h-full min-h-0 overflow-hidden lg:min-h-155"
      // Dotted paper background: a gradient pattern has no Tailwind token.
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(116,120,113,.22) 1px, transparent 0)",
        backgroundSize: isMobile ? "24px 24px" : "32px 32px",
      }}
    >
      <div ref={boardRef} className="absolute inset-0">
        {size.width > 0 ? (
          <svg
            className="pointer-events-none absolute inset-0 size-full"
            viewBox={`0 0 ${size.width} ${size.height}`}
            preserveAspectRatio="none"
            aria-hidden
          >
            {LINKS.map(([a, b]) => (
              <LinkLine
                key={`${a}-${b}`}
                from={positions[a]}
                to={positions[b]}
                width={size.width}
                height={size.height}
                connected={outfit[a] !== undefined && outfit[b] !== undefined}
                animate={!reducedMotion}
              />
            ))}
          </svg>
        ) : null}

        {SLOTS.map((slot) => (
          <SlotCard
            key={slot.key}
            slot={slot}
            position={positions[slot.key]}
            width={
              geometry
                ? slot.key === "extra"
                  ? geometry.cardWidth * 0.62
                  : geometry.cardWidth
                : undefined
            }
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            pieceId={outfit[slot.key]}
            locked={locked.includes(slot.key)}
            landTick={landTicks[slot.key] ?? 0}
            thinking={thinking}
            moving={moving === slot.key}
            over={over === slot.key}
            highlighted={highlighted === slot.key}
            onPointerDown={(event) => handlePointerDown(slot.key, event)}
            onPointerMove={handlePointerMove}
            onPointerEnd={handlePointerEnd}
            onDragOver={(event) => {
              event.preventDefault();
              setOver(slot.key);
            }}
            onDragLeave={() => setOver((current) => (current === slot.key ? null : current))}
            onDrop={(event) => handleDrop(slot.key, event)}
            onChoose={() => handleChoose(slot.key)}
            onToggleLock={() => onToggleLock(slot.key)}
            onClear={() => onClear(slot.key)}
          />
        ))}
      </div>

      <ReadingCard ref={readingRef} reading={reading} />
    </section>
  );
}

/**
 * One line between two slots. Dashed and faint while one end is empty; a fine solid line
 * once both are filled, which draws itself end to end the first time it connects.
 */
function LinkLine({
  from,
  to,
  width,
  height,
  connected,
  animate,
}: {
  from: Point;
  to: Point;
  width: number;
  height: number;
  connected: boolean;
  animate: boolean;
}) {
  const lineRef = useRef<SVGLineElement>(null);
  const wasConnectedRef = useRef(connected);
  const x1 = (from.x * width) / 100;
  const y1 = (from.y * height) / 100;
  const x2 = (to.x * width) / 100;
  const y2 = (to.y * height) / 100;
  const length = Math.hypot(x2 - x1, y2 - y1);

  // Draw once when the line goes from open to connected. Moving a card later only moves
  // the ends (the effect sees "was already connected" and does nothing).
  useEffect(() => {
    const line = lineRef.current;
    const justConnected = connected && !wasConnectedRef.current;
    wasConnectedRef.current = connected;
    if (!line || !justConnected || !animate) {
      return;
    }
    line.style.strokeDasharray = `${length}`;
    const animation = line.animate(
      [{ strokeDashoffset: `${length}` }, { strokeDashoffset: "0" }],
      { duration: 600, easing: "cubic-bezier(.25,.6,.2,1)" },
    );
    const reset = () => {
      line.style.strokeDasharray = "";
    };
    animation.onfinish = reset;
    return () => {
      animation.cancel();
      reset();
    };
  }, [connected, animate, length]);

  return (
    <line
      ref={lineRef}
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      strokeLinecap="round"
      strokeDasharray={connected ? undefined : "3 6"}
      className={cn(
        "stroke-primary stroke-1 transition-opacity duration-700 motion-reduce:transition-none",
        connected ? "opacity-45" : "opacity-20",
      )}
    />
  );
}

function SlotCard({
  slot,
  position,
  width,
  isMobile,
  reducedMotion,
  pieceId,
  locked,
  landTick,
  thinking,
  moving,
  over,
  highlighted,
  onPointerDown,
  onPointerMove,
  onPointerEnd,
  onDragOver,
  onDragLeave,
  onDrop,
  onChoose,
  onToggleLock,
  onClear,
}: {
  slot: SlotDef;
  position: Point;
  /** Mobile only: card width computed from the board height. Desktop uses w-52 (208px). */
  width: number | undefined;
  isMobile: boolean;
  reducedMotion: boolean;
  pieceId: number | undefined;
  locked: boolean;
  landTick: number;
  thinking: boolean;
  moving: boolean;
  over: boolean;
  highlighted: boolean;
  onPointerDown: (event: PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLDivElement>) => void;
  onPointerEnd: () => void;
  onDragOver: (event: DragEvent<HTMLDivElement>) => void;
  onDragLeave: () => void;
  onDrop: (event: DragEvent<HTMLDivElement>) => void;
  onChoose: () => void;
  onToggleLock: () => void;
  onClear: () => void;
}) {
  const piece = pieceId === undefined ? undefined : pieceById(pieceId);
  const imageRef = useRef<HTMLImageElement>(null);

  // A piece just landed: it falls in from slightly above, out of a blur.
  useEffect(() => {
    const image = imageRef.current;
    if (landTick === 0 || !image || reducedMotion) {
      return;
    }
    const animation = image.animate(
      [
        { opacity: 0, transform: "translateY(-24px) scale(1.08)", filter: "blur(6px)" },
        { opacity: 1, transform: "none", filter: "none" },
      ],
      { duration: 700, easing: EASE },
    );
    return () => animation.cancel();
  }, [landTick, reducedMotion]);

  const roundButton = cn(
    "absolute z-20 items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur-lg",
    isMobile ? "top-space-xs size-6" : "top-space-sm size-7",
  );

  return (
    <div
      className={cn(
        "group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col gap-space-xs",
        isMobile ? undefined : "w-52",
        moving ? "z-30" : "z-10",
      )}
      style={{ left: `${position.x}%`, top: `${position.y}%`, width }}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div
        className={cn(
          "relative flex aspect-3/4 touch-none select-none items-center justify-center overflow-hidden rounded-lg border transition duration-300 motion-reduce:transition-none",
          piece
            ? "border-solid border-border bg-surface-lowest shadow-elevated"
            : "border-dashed border-outline-variant bg-background/75 backdrop-blur-sm",
          (highlighted || over) && "border-solid border-primary",
          highlighted && isMobile && "ring-4 ring-primary/20",
          over && "scale-105 ring-4 ring-primary/15",
          locked && "ring-2 ring-primary",
          moving ? "scale-105 cursor-grabbing shadow-2xl" : "cursor-grab",
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        // The click is handled here, not on the inner button: while dragging, the card holds
        // the pointer (pointer capture), so a mouse click lands on this element. A keyboard
        // click on the inner button bubbles up here too. Lock and clear are skipped.
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("[data-slot-action]")) {
            return;
          }
          onChoose();
        }}
      >
        {piece ? (
          // Plain <img>, as in the other labs. draggable={false} and pointer-events-none
          // stop the browser's own image drag, which would steal the card drag.
          <img
            ref={imageRef}
            src={piece.src}
            alt={`${piece.name}, ${piece.brand}`}
            draggable={false}
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />
        ) : null}

        {/* The whole card is a real button, so a slot can be chosen with keyboard or tap. */}
        <button
          type="button"
          aria-label={piece ? `${slot.label}: ${piece.name}. Change` : `Choose a piece for ${slot.label}`}
          className="absolute inset-0 z-0 flex flex-col items-center justify-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          {piece ? null : (
            <span className={cn("flex flex-col", isMobile ? "p-space-sm" : "p-space-md")}>
              <Eyebrow>{slot.label}</Eyebrow>
              <span className="text-body-sm text-muted-foreground">Drop a piece</span>
            </span>
          )}
        </button>

        {/* "Koyun is thinking": a soft pulse over every slot that is not locked. */}
        {thinking && !locked ? (
          <span aria-hidden className="pointer-events-none absolute inset-0 z-10 animate-pulse bg-surface-lowest/60" />
        ) : null}

        {piece ? (
          <>
            <button
              type="button"
              data-slot-action
              aria-pressed={locked}
              aria-label={locked ? `Unlock ${piece.name}` : `Lock ${piece.name}`}
              title={locked ? "Unlock this piece" : "Lock this piece"}
              onClick={onToggleLock}
              className={cn(
                roundButton,
                "flex",
                isMobile ? "right-space-xs" : "right-space-sm",
                locked && "border-primary bg-primary text-primary-foreground",
              )}
            >
              {locked ? <Lock aria-hidden className="size-3" /> : <LockOpen aria-hidden className="size-3" />}
            </button>
            <button
              type="button"
              data-slot-action
              aria-label={`Remove ${piece.name}`}
              title="Remove"
              onClick={onClear}
              className={cn(
                roundButton,
                // Desktop: shown on hover or keyboard focus. Mobile: always (no hover on touch).
                isMobile ? "left-space-xs flex" : "left-space-sm hidden group-hover:flex group-focus-within:flex",
              )}
            >
              <X aria-hidden className="size-3" />
            </button>
          </>
        ) : null}
      </div>

      <div className={cn("flex min-w-0 flex-col", isMobile ? "min-h-12" : "min-h-10")}>
        {piece ? (
          <>
            <span className={cn("truncate font-medium", isMobile ? "text-body-sm" : "text-body-md")}>
              {piece.name}
            </span>
            <span
              className={cn(
                "truncate text-muted-foreground",
                isMobile ? "text-label-sm font-normal" : "text-body-sm",
              )}
            >
              {piece.brand}
            </span>
          </>
        ) : null}
      </div>
    </div>
  );
}

/** "How it reads": glass card over the board. Bottom-left on desktop, across the top on mobile. */
function ReadingCard({
  ref,
  reading,
}: {
  ref: Ref<HTMLDivElement>;
  reading: Reading;
}) {
  return (
    <div
      ref={ref}
      className="absolute inset-x-space-md top-space-md z-20 flex flex-col gap-space-xs rounded-lg border border-border bg-background/60 px-space-md py-space-sm shadow-elevated backdrop-blur-md backdrop-saturate-125 lg:inset-x-auto lg:top-auto lg:bottom-space-lg lg:left-space-lg lg:max-w-md lg:px-space-lg lg:py-space-md"
    >
      <Eyebrow>How it reads</Eyebrow>
      <p className="text-body-md font-medium">{reading.title}</p>
      <p className="text-body-sm text-muted-foreground">{reading.text}</p>
      <div
        role="meter"
        aria-label="Fit with the collection"
        aria-valuemin={0}
        aria-valuemax={5}
        aria-valuenow={reading.fit}
        className="mt-space-xs flex gap-0.75"
      >
        {[0, 1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={cn(
              "h-1 w-4.5 rounded-full transition-colors duration-500 motion-reduce:transition-none",
              segment < reading.fit ? "bg-primary" : "bg-surface-high",
            )}
          />
        ))}
      </div>
    </div>
  );
}
