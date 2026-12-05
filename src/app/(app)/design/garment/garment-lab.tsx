"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

import { buttonStyles } from "@/shared/components/koyun/button";
import {
  Card,
  ColorDots,
  ImageBadge,
  SpecRow,
} from "@/shared/components/koyun/card";
import { SegmentedControl } from "@/shared/components/koyun/garment-grid";
import {
  Block,
  Container,
  Eyebrow,
  Section,
  SectionHeader,
} from "@/shared/components/koyun/layout";
import { cn } from "@/shared/lib/utils";

// Garment detail design lab. Sample data only: every text, number and list below will come
// from the backend (see doc/estado-y-plan.md, garment detail gaps). Nothing is computed here.
//
// The page tells three stories in order: what the garment is (the product sheet), how it fits
// the wardrobe (Usage) and what it says about you (Identity, ending in shoppable directions).

const photo = (key: string) =>
  `https://lh3.googleusercontent.com/aida-public/${key}`;

const jacket = photo(
  "AB6AXuA3Mj4_TBxFSPCKJjitVaCB3PKM8h9PJdtZZuUpadZnzjWMuiIvJp3ygerrK2EjLX0ea_wD5xWl-0LWYIyhTxVUlfdJYdOJzST4u5wegJ16sazTVVUOsP1nm1JpfSGMzoTy6-POszQxC-6c9Rfcf7KEmA7TSW5f7tO0IqlnsRzh9gUPcsJP6udyZK8ZndzsrzgH6PH7cGAvj7g_WuQzTdljfTEcmip7ODQoDasZ9vU",
);
const denim = photo(
  "AB6AXuBT3ger6SxF6IK3Q41R5Qve7wr6DK6dJX_NbNiZex0HwqGPlwgUVeTo9MwJ15Z-Eq6CEH8GxbOD6mQZTcK30APgjITkyd_E7W40Dghu2v95kT5LkMBO-4oqEuQb2hB4wlJT8TzTZkg381ERxu4LNGp6FkcuIihv4OWpc3HkCqiD_hek6ePSS89jDiNR1zol9tCLgMEYRm7nAkat9OSEpyJdC-T1pcOSoMlMGXkQPrQ",
);
const knit = photo(
  "AB6AXuBjrjXm9AG_Pzy5tZ1Tw8p9ZtOkvUt7fMa2YDbQCCUY79oBl0vrC-iLVUXYLU-Fxboa1rlfi4FFp2Wm_8dUKM92FrmOH-FBjWdYnhhiOZe5L7c6Q0zOiv7u2paUboKfRpD9dbaDS_IolkNT-nMc23Z6yi_kqzu7b0L2JFJ5CZSWxBprtn3DCe6k6et992Dc6yQypnvYGT9jq6k2uYkRGtoFI78zswjODHZPXIWWiiQ",
);
const boots = photo(
  "AB6AXuArDLyjK8a2DRl5cyw_J7pWYEu5-MwWpaZ0x1zYBphoJnubv1QKzPv9Qi08_2avpUGqP-uAPvYwjjNHz98dDNZY_Ege-O7nsnWzquiYWFT1Xh38UO1PYVV-LH8WfZ_w0kcU9vN_-0kgkKUeNld-HOjPgOKIq254ap4kEwax4F6lm6iycfMHDFwgCJ2MRyLCPXre_yLsPtQ5XuGF4uK4G0CQXKmlMBZN8f2kqdWhlIc",
);
const wool = photo(
  "AB6AXuC4SYQcaufG5xCF1HT0lDm1KJUN9EQlkRnhmXgRTtAUrD83jEfrWMRb-q7GWXPrNUA0RL-mSu3fYVtrQKCyd_v5t2D-kk-o_eoOnu9iGFIWWFh4gs0pKtv06fPAweuwk8oKOL0OcqdNcYLfat3c4c-b7K7mLhMol5z4ZhLzkHMXS_ReGt73AUIA_98VnMEJL8gBzMCO5xJiZbPYl3oQCMwP5OOc0IWeACO16bsRg6A",
);

const portraits = [
  { label: "Front", src: jacket },
  {
    label: "Collar",
    src: photo(
      "AB6AXuB1NZpLOJ4kYN61GjpSxO0wyPPtgFMpNEBCMsv2-rsesz9GtuDkmJZ83Ql-SJ4DyQODCdA-s_dZ_k50lgteCaGhzMogn_fGEp5LGyScXYh_JH8wbPhz36xcFaay2ow5T2jeE05dswWwdBSEqP_dFkCQhdBlbj5B5QCEYea_GiTm6MaeG4tBwoj4-zC3Eynt9AVG-bhXTiE0rd4Sl7jSUQyYyq-dIQT-In_AMpReq9o",
    ),
  },
  {
    label: "Lining",
    src: photo(
      "AB6AXuAPy_v46OHiJjR8R3dSxdbY18yHU2lsuDd-Pz7rUGo75vS4oZ3QB41dppdI_2stkwUVomo1jFbfkFzyLPjXUaHrhCjZcRXEtNCmUmCdYnD6rJ29qb1MnKOzTM-qCszQ5fbHxbKt6N7OFje0eU4Jjh0EVQnZHa_h3JuLo_I59IyZTJvOyN_TjprBZzhmRwrCvUREOgH2kOTA3spQT3zlOFByjIN6lN4E8NjiNkXLEME",
    ),
  },
  {
    label: "Back",
    src: photo(
      "AB6AXuCFalPlhh4kprs4eOrFI1NtRd0GVeqextKWyeQj1wvXVJyeiPmWkQyW1XMz7p8iTjBL-imcCRyNfk0X_AMspiixnxRmge86LJycfjokuAalhTdUInlp1ipz4wF-8bodJo9q_lcMqbKjcG9RlI4Jd3yNndRIcsfRYxahCA0xRFdwx_gtGfHmrWi6FFEbdJ54J7-fTCZ54KhsGsWRsywxgW17Z9IuIRbFcQ_bMpWHSUc",
    ),
  },
] as const;

const tags = [
  "British Heritage",
  "Rain ready",
  "Autumn / Winter",
  "Size M",
] as const;

const glance = [
  { label: "Identity", value: "Very you · Hard to replace", href: "#identity" },
  { label: "Season", value: "Peak now", href: "#usage" },
  { label: "Wardrobe", value: "14 outfits · 3 collections", href: "#usage" },
] as const;

const garmentColours = [
  { name: "Olive", hex: "#4b5139" },
  { name: "Dark brown", hex: "#4a2e1d" },
  { name: "Tartan", hex: "#7a1f24" },
] as const;

const garmentSpecs = [
  ["Fabric", "6 oz Sylkoil waxed cotton · tartan lining"],
  ["Care", "Sponge clean · re-wax yearly"],
  ["Size", "M"],
  ["Worn", "18 times · last 4 days ago"],
  ["In wardrobe since", "Oct 2024"],
] as const;

type Coverage = "full" | "part" | "none";

// Jan..Dec for the user's climate. The backend decides the state of each month.
const coverage: ReadonlyArray<readonly [string, Coverage]> = [
  ["Jan", "part"],
  ["Feb", "full"],
  ["Mar", "full"],
  ["Apr", "none"],
  ["May", "none"],
  ["Jun", "none"],
  ["Jul", "none"],
  ["Aug", "none"],
  ["Sep", "none"],
  ["Oct", "full"],
  ["Nov", "full"],
  ["Dec", "part"],
];
const currentMonth = 11;

const coverageTones: Record<Coverage, string> = {
  full: "bg-primary",
  part: "bg-primary/40",
  none: "bg-surface-container-high",
};

const coverageLegend: ReadonlyArray<readonly [Coverage, string]> = [
  ["full", "Covers it"],
  ["part", "Needs a layer"],
  ["none", "Rests"],
];

const collections = [
  ["01", "Northern Autumn", "Core", "Here it is the everyday weather anchor."],
  [
    "02",
    "Quiet Architecture",
    "Member",
    "Adds utility without breaking the calm.",
  ],
  ["03", "British Country", "Member", "Weather-ready heritage. A natural fit."],
] as const;

const outfits = [
  [
    "Client Architecture",
    "Formal meeting · Worn 8 times",
    photo(
      "AB6AXuDCRr47ZUEDY2Q4AOPBP9OLIEF_Nh8OVmWyO9irRRloZsBcXw1Ym2WDeu7D-5HUTTg9VFHo_LBeqRaZU4Gapzl_9xagQ68vetG_ZZt4h95AhCm34Jwd3MqNVNkf1nPowSCWXO1v4NqA_o8Ul14I3oiDs9zIFC0JRoUk2xDn8GseqGpLACl1imiaVJest_ovu8LaWB_-ZJXE5yYc2i3_kmQgXlw4QmCD7IQKw7pFbrY",
    ),
  ],
  [
    "Rainy Studio Commute",
    "Wet cold · Worn 6 times",
    photo(
      "AB6AXuB9Ld-dil2GW8mFCdQsJydx6McEXnJjJ_3K90AUpQgzOj90Sz4ba2AiD7ZDWj56I15kKl0a_2TqpcRXKfEYuEOpB-rtawZnNd4-upoe6H2oGzybif4cs-WL7TazXq5AlxBkj8i8eDAoR0-JT7hhhL2dGBs9omy8QnQUTQDzvRIEzNLEh_hNsBXTO0L5AbW61bjAHj0pUxkU4qNlcCHVWJrr4Ez2vU0VQKOaxfuQs3M",
    ),
  ],
  [
    "Sunday Gallery Walk",
    "Weekend cultural · Worn 4 times",
    photo(
      "AB6AXuDqi7UMwTNvoJpNFz_7pwyhA9uyflDq4bKdFwUfgPTr1jJTyITQG3wGWX57ZnIDhZndgk49XJbmlhfdriYOEoLDgXLvPA3Oe2Kmnk4duSrNqVqGRqniIgJoqJYipyobtJ-aunWn6uFBQg6IxmwE4qfXs7by1xWO5el9je1ZE4n64iLM3KzQ4L8UUzBXqM3BTLyzFNnRH6-aXYmVhByiKMklQLMFbn-LxagP-8mDDw4",
    ),
  ],
  ["Wet Morning Uniform", "Rain · Worn 3 times", jacket],
] as const;

// --- Quiet motion -------------------------------------------------------------------------

/** True once the element has entered the screen. Never turns false again. */
function useInView(ref: RefObject<HTMLElement | null>) {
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
function Reveal({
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

// --- Product sheet ------------------------------------------------------------------------

function Hero() {
  const [active, setActive] = useState(0);
  const current = portraits[active] ?? portraits[0];

  return (
    <Container className="py-space-xl">
      <a href="#" className={buttonStyles("link", "mb-space-lg inline-flex")}>
        Back to wardrobe
      </a>

      <div className="grid items-start gap-space-xl lg:grid-cols-12 lg:gap-gutter">
        <div className="flex flex-col gap-space-sm lg:sticky lg:top-space-xl lg:col-span-5">
          <div className="relative aspect-3/4 overflow-hidden rounded-lg border border-border bg-surface-container">
            <img
              className="size-full object-cover"
              src={current.src}
              alt={`Ashby Wax Jacket, ${current.label.toLowerCase()}`}
            />
            <ImageBadge>Barbour</ImageBadge>
          </div>
          <div className="grid grid-cols-4 gap-space-sm">
            {portraits.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                aria-label={item.label}
                className={cn(
                  "aspect-square overflow-hidden rounded-lg border bg-surface-container transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  index === active
                    ? "border-primary"
                    : "border-border opacity-70 hover:opacity-100",
                )}
              >
                <img className="size-full object-cover" src={item.src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex max-w-2xl flex-col gap-space-lg lg:col-span-7 lg:pl-space-xl">
          <div className="flex items-center justify-between gap-space-md">
            <Eyebrow>Outerwear</Eyebrow>
            <span className="flex gap-space-md">
              <a href="#" className={buttonStyles("link")}>
                Edit
              </a>
              <a href="#" className={buttonStyles("link", "text-destructive")}>
                Delete
              </a>
            </span>
          </div>

          <div className="flex flex-col gap-space-sm">
            <h1 className="text-headline-xl">Ashby Wax Jacket</h1>
            <p className="text-body-lg text-muted-foreground">
              The jacket that anchors most of your British Heritage
              combinations.
            </p>
          </div>

          <ul className="flex flex-wrap gap-space-xs">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-border px-space-sm py-space-xs text-tech-sm text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-space-sm">
            <button type="button" className={buttonStyles("primary")}>
              Wear it today
            </button>
            <a href="#usage" className={buttonStyles("secondary")}>
              How to style it
            </a>
          </div>

          <Card elevated className="gap-0 py-space-md">
            <Eyebrow className="mb-space-xs">At a glance</Eyebrow>
            {glance.map((row) => (
              <a
                key={row.label}
                href={row.href}
                className="group flex items-baseline gap-space-md border-b border-border py-space-md last:border-b-0 last:pb-0"
              >
                <Eyebrow className="w-28 shrink-0">{row.label}</Eyebrow>
                <span className="flex-1 text-body-md font-medium">
                  {row.value}
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-4 self-center text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary"
                />
              </a>
            ))}
          </Card>

          <div className="flex flex-col gap-space-md pt-space-lg">
            <Eyebrow>The garment</Eyebrow>
            <p className="text-body-lg">
              Classic Barbour field jacket in waxed cotton, corduroy collar,
              two-way zip with press-stud storm flap, bellows pockets.
            </p>
            <dl className="flex flex-col divide-y divide-border *:py-space-sm">
              <SpecRow
                label="Colours"
                value={
                  <span className="inline-flex items-center gap-space-sm">
                    <ColorDots colors={garmentColours} />
                    {garmentColours.map((colour) => colour.name).join(", ")}
                  </span>
                }
              />
              {garmentSpecs.map(([label, value]) => (
                <SpecRow key={label} label={label} value={value} />
              ))}
            </dl>
          </div>
        </div>
      </div>
    </Container>
  );
}

// --- Usage --------------------------------------------------------------------------------

function SeasonCoverage() {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref);

  return (
    <div ref={ref} className="flex flex-col gap-space-md">
      <div className="grid grid-cols-12 gap-space-xs">
        {coverage.map(([month, state], index) => (
          <div key={month} className="flex flex-col gap-space-sm text-center">
            <span
              className={cn(
                "h-12 origin-bottom rounded-sm transition-transform duration-700 ease-out motion-reduce:transition-none",
                coverageTones[state],
                shown ? "scale-y-100" : "scale-y-0 motion-reduce:scale-y-100",
              )}
              style={{ transitionDelay: `${index * 60}ms` }}
            />
            <span
              className={cn(
                "text-body-sm",
                index === currentMonth
                  ? "font-medium text-primary-deep"
                  : "text-muted-foreground",
              )}
            >
              {month}
            </span>
          </div>
        ))}
      </div>
      <ul className="flex flex-wrap gap-space-lg text-body-sm text-muted-foreground">
        {coverageLegend.map(([state, label]) => (
          <li key={state} className="inline-flex items-center gap-space-xs">
            <span className={cn("size-3 rounded-sm", coverageTones[state])} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Collections() {
  return (
    <ul className="flex flex-col">
      {collections.map(([index, name, role, note]) => (
        <li
          key={name}
          className="border-t border-border py-space-md first:border-t-0 first:pt-0"
        >
          <a
            href="#"
            className="grid grid-cols-12 items-baseline gap-x-space-md gap-y-space-xs"
          >
            <span className="col-span-1 text-body-sm text-muted-foreground">
              {index}
            </span>
            <h4 className="col-span-9 text-headline-sm">{name}</h4>
            <span
              className={cn(
                "col-span-2 text-right text-body-sm",
                role === "Core" ? "text-primary" : "text-muted-foreground",
              )}
            >
              {role}
            </span>
            <p className="col-span-11 col-start-2 text-body-md text-muted-foreground">
              {note}
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Outfits() {
  return (
    <div className="grid grid-cols-2 gap-space-md md:grid-cols-4">
      {outfits.map(([name, meta, src]) => (
        <a key={name} href="#" className="group flex flex-col gap-space-sm">
          <div className="aspect-3/4 overflow-hidden rounded-lg border border-border bg-surface-container">
            <img
              className="size-full object-cover transition duration-700 group-hover:scale-105"
              src={src}
              alt={name}
            />
          </div>
          <span className="flex flex-col">
            <span className="text-body-md font-medium">{name}</span>
            <span className="text-body-sm text-muted-foreground">{meta}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

type NetworkMode = "all" | "strongest" | "core";

const networkModes: ReadonlyArray<{ value: NetworkMode; label: string }> = [
  { value: "all", label: "All" },
  { value: "strongest", label: "Strongest" },
  { value: "core", label: "Core only" },
];

type MapNode = {
  id: string;
  title: string;
  kind: "Garment" | "Outfit" | "Collection" | "Occasion";
  affinity: string;
  description: string;
  position: string;
  image?: string;
  resonant: boolean;
};

const mapNodes: readonly MapNode[] = [
  {
    id: "denim",
    title: "Raw Selvedge Denim",
    kind: "Garment",
    affinity: "Worn together 11 times",
    description:
      "Grounds the jacket with a relaxed base and keeps it from feeling too formal.",
    position: "left-[36%] top-[32%]",
    image: denim,
    resonant: true,
  },
  {
    id: "knit",
    title: "The Row Knit",
    kind: "Garment",
    affinity: "Worn together 9 times",
    description: "Softens the field jacket and pushes it toward quiet luxury.",
    position: "left-[63%] top-[35%]",
    image: knit,
    resonant: true,
  },
  {
    id: "alden",
    title: "Alden 990",
    kind: "Garment",
    affinity: "Worn together 8 times",
    description:
      "Adds polished weight below the jacket: wet weather becomes classic menswear.",
    position: "left-[40%] top-[66%]",
    image: boots,
    resonant: true,
  },
  {
    id: "wool",
    title: "Boiled Wool Trouser",
    kind: "Garment",
    affinity: "Worn together 5 times",
    description:
      "Keeps the outfit warm while reducing the jacket's ruggedness.",
    position: "left-[66%] top-[62%]",
    image: wool,
    resonant: true,
  },
  {
    id: "northern-autumn",
    title: "Northern Autumn",
    kind: "Collection",
    affinity: "Core piece",
    description:
      "The collection where this jacket is the everyday weather anchor.",
    position: "left-[72%] top-[16%]",
    resonant: true,
  },
  {
    id: "client-architecture",
    title: "Client Architecture",
    kind: "Outfit",
    affinity: "Worn 8 times",
    description: "Smart-casual winter silhouette for client meetings.",
    position: "left-[24%] top-[18%]",
    resonant: true,
  },
  {
    id: "rainy-commute",
    title: "Rainy commute",
    kind: "Occasion",
    affinity: "Practical",
    description:
      "Useful, but less defining: wet-weather transit rather than a signature moment.",
    position: "left-[22%] top-[86%]",
    resonant: false,
  },
  {
    id: "countryside",
    title: "Weekend countryside",
    kind: "Occasion",
    affinity: "Occasional",
    description: "Possible, but here the jacket feels more urban than field.",
    position: "left-[76%] top-[86%]",
    resonant: false,
  },
];

const ringClass =
  "transition duration-1000 ease-out motion-reduce:transition-none";

function WardrobeMap() {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref);
  const [mode, setMode] = useState<NetworkMode>("all");
  const [activeId, setActiveId] = useState<string>(mapNodes[0]?.id ?? "");
  const activeNode =
    mapNodes.find((node) => node.id === activeId) ?? mapNodes[0];

  return (
    <div
      ref={ref}
      className="relative h-[560px] select-none overflow-hidden rounded-lg border border-border bg-surface-container-lowest shadow-elevated"
    >
      <svg
        className="absolute inset-0 size-full text-outline-variant"
        aria-hidden
        preserveAspectRatio="none"
      >
        {[
          ["18%", "22%", "3 4", "1", 0],
          ["31%", "35%", "2 4", "0.7", 150],
          ["44%", "46%", "2 6", "0.5", 300],
        ].map(([rx, ry, dash, strength, delay]) => (
          <ellipse
            key={String(rx)}
            cx="50%"
            cy="50%"
            rx={rx}
            ry={ry}
            fill="none"
            stroke="currentColor"
            strokeDasharray={String(dash)}
            className={ringClass}
            style={{
              opacity: shown ? Number(strength) : 0,
              transitionDelay: `${delay}ms`,
            }}
          />
        ))}
        {[
          ["36%", "32%"],
          ["63%", "35%"],
          ["40%", "66%"],
          ["66%", "62%"],
        ].map(([x, y], index) => (
          <line
            key={`${x}-${y}`}
            x1="50%"
            y1="50%"
            x2={x}
            y2={y}
            stroke="var(--primary)"
            strokeDasharray="2 3"
            className={ringClass}
            style={{
              opacity: shown ? 0.35 : 0,
              transitionDelay: `${600 + index * 150}ms`,
            }}
          />
        ))}
      </svg>

      <div className="absolute right-space-md top-space-md z-30">
        <SegmentedControl
          label="Network lens"
          options={networkModes}
          value={mode}
          onChange={setMode}
        />
      </div>

      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="size-32 rounded-full border-2 border-primary bg-background p-space-xs shadow-elevated">
          <img
            className="size-full rounded-full object-cover"
            src={jacket}
            alt="Ashby Wax Jacket"
          />
        </div>
      </div>

      {/* The wrapper fades in; the nodes keep their own dimming for the lens buttons. */}
      <div
        className={cn(
          ringClass,
          "absolute inset-0 delay-1000",
          shown ? "opacity-100" : "opacity-0 motion-reduce:opacity-100",
        )}
      >
        {mapNodes.map((node) => {
          const dimmed =
            (mode === "core" && !node.resonant) ||
            (mode === "strongest" && node.kind !== "Garment");
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setActiveId(node.id)}
              onFocus={() => setActiveId(node.id)}
              onClick={() => setActiveId(node.id)}
              className={cn(
                "absolute z-20 -translate-x-1/2 -translate-y-1/2 transition duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                node.position,
                dimmed && "opacity-20 grayscale",
              )}
            >
              <span
                className={cn(
                  "flex items-center gap-space-sm rounded-full border bg-surface-container-lowest shadow-elevated",
                  node.image
                    ? "p-space-xs pr-space-md"
                    : "px-space-md py-space-xs",
                  activeId === node.id ? "border-primary" : "border-border",
                )}
              >
                {node.image ? (
                  <img
                    className="size-10 rounded-full border border-border object-cover"
                    src={node.image}
                    alt=""
                  />
                ) : (
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      node.resonant ? "bg-primary" : "bg-outline",
                    )}
                  />
                )}
                <span className="flex flex-col text-left">
                  <span className="text-body-sm font-medium text-ink">
                    {node.title}
                  </span>
                  <span className="text-body-sm text-muted-foreground">
                    {node.kind}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {activeNode ? (
        <div className="absolute bottom-space-md left-space-md z-30 hidden max-w-sm flex-col gap-space-xs rounded-lg border border-border bg-background/85 p-space-md shadow-elevated backdrop-blur-lg md:flex">
          <span className="flex items-center justify-between gap-space-md">
            <Eyebrow>{activeNode.kind}</Eyebrow>
            <span className="text-body-sm text-primary">
              {activeNode.affinity}
            </span>
          </span>
          <h4 className="text-headline-sm">{activeNode.title}</h4>
          <p className="text-body-sm text-muted-foreground">
            {activeNode.description}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function Usage() {
  return (
    <Section tone="muted" id="usage">
      <SectionHeader
        eyebrow="Usage"
        title="How it fits your wardrobe."
        description="When it covers you, where it lives, where it appears and what it works with."
      />
      <div className="flex flex-col gap-16 lg:gap-20">
        <Reveal className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Block
            layout="stacked"
            eyebrow="Season"
            title="October to March, with help in deep winter."
            text="Waxed cotton, not insulated. In a Madrid January it needs a knit underneath."
          >
            <SeasonCoverage />
          </Block>
          <Block
            layout="stacked"
            eyebrow="Collections · 3"
            title="Where it lives."
          >
            <Collections />
          </Block>
        </Reveal>

        <Reveal>
          <Block
            eyebrow="Outfits · 14"
            title="Where it appears."
            text="The four you return to most. Each one leans on the jacket for the same reason: it is the only layer that holds a wet morning and a calm, tailored line at once. Take it out and the knit and the boots lose their frame."
            action={
              <a href="#" className={buttonStyles("link")}>
                See all 14
              </a>
            }
          >
            <Outfits />
          </Block>
        </Reveal>

        <Reveal>
          <Block
            layout="stacked"
            eyebrow="Network"
            title="Works especially well with."
            text="The closer a piece sits, the more often you wear them together."
          >
            <WardrobeMap />
          </Block>
        </Reveal>
      </div>
    </Section>
  );
}

// --- Identity -----------------------------------------------------------------------------

type Product = {
  brand: string;
  name: string;
  price: string;
  why: string;
  image: string;
  partner: boolean;
};

type Direction = {
  eyebrow: string;
  title: string;
  text: string;
  products: readonly Product[];
};

type StyleFit = {
  name: string;
  level: string;
  tone: "strong" | "weak" | "other";
};

type IdentityCase = {
  verdict: string;
  score: string;
  story: string;
  fit: readonly StyleFit[];
  tension: string;
  weight: {
    kind: "hard" | "easy";
    label: string;
    text: string;
    facts: ReadonlyArray<readonly [string, string]>;
  };
  intro: string;
  directions: readonly Direction[];
};

type CaseKey = "you" | "notyou";

const cases: Record<CaseKey, IdentityCase> = {
  you: {
    verdict: "Very you.",
    score: "91% match with your wardrobe",
    story:
      "It sits exactly where your two strongest styles meet: heritage for the weather, quiet luxury for the restraint. You chose it, you wear it, and it holds three of your collections together.",
    fit: [
      { name: "British heritage", level: "Strong", tone: "strong" },
      { name: "Quiet luxury", level: "Strong", tone: "strong" },
      { name: "Classic menswear", level: "Present", tone: "strong" },
    ],
    tension:
      "Nothing here pulls against you. If anything, it is slightly more rugged than your city pieces.",
    weight: {
      kind: "hard",
      label: "Hard to replace.",
      text: "Your only waxed outerwear. Nothing else covers cold rain with this formality; without it, most of your cold-weather looks would lose their anchor.",
      facts: [
        ["21", "Outfits would lose it"],
        ["3", "Collections depend on it"],
        ["2", "Occasions left uncovered"],
      ],
    },
    intro: "Keep the role. Choose how.",
    directions: [
      {
        eyebrow: "Upgrade",
        title: "Same role, built to last.",
        text: "Your Ashby carries more of your wardrobe than any other outer layer, and it is starting to show it. A heavier cloth keeps the same role for another twenty winters. Makers that re-wax and repair for life turn a jacket you replace into one you keep.",
        products: [
          {
            brand: "Private White V.C.",
            name: "Waxed Field Jacket",
            price: "€ 695",
            why: "Made in Manchester, lifetime repairs",
            image: jacket,
            partner: true,
          },
          {
            brand: "Grenfell",
            name: "Shooter Ventile",
            price: "€ 820",
            why: "Ventile cotton, no re-waxing",
            image: jacket,
            partner: false,
          },
          {
            brand: "Barbour",
            name: "Bedale Gold Standard",
            price: "€ 540",
            why: "Closest cut to yours",
            image: jacket,
            partner: false,
          },
        ],
      },
      {
        eyebrow: "Lower price",
        title: "The same role for less.",
        text: "If what matters is the shape and the olive, not the cloth, a lighter version does the job in the city. You lose the rain protection of real wax and a few years of life. You keep every outfit it anchors today.",
        products: [
          {
            brand: "Zara",
            name: "Waxed-effect Jacket",
            price: "€ 89",
            why: "Same olive tone, lighter cloth",
            image: jacket,
            partner: true,
          },
          {
            brand: "Massimo Dutti",
            name: "Waxed Cotton Field",
            price: "€ 199",
            why: "Corduroy collar, close fit",
            image: jacket,
            partner: false,
          },
          {
            brand: "Uniqlo U",
            name: "Utility Jacket",
            price: "€ 99",
            why: "Unwaxed, city weight",
            image: jacket,
            partner: false,
          },
        ],
      },
      {
        eyebrow: "Smart casual",
        title: "Move the role toward the city.",
        text: "Most of the outfits around this jacket are already halfway to the city: the cream knit, the Aldens, the dark denim. A softer outer layer would finish that move. You keep the heritage, lose the field, and open the role to the office and the dinner.",
        products: [
          {
            brand: "Valstar",
            name: "Valstarino Suede",
            price: "€ 1 150",
            why: "Softer, works with tailoring",
            image: knit,
            partner: true,
          },
          {
            brand: "Private White V.C.",
            name: "Harrington",
            price: "€ 395",
            why: "Cleaner line, same British origin",
            image: wool,
            partner: false,
          },
          {
            brand: "Aurelien",
            name: "Wool Overshirt",
            price: "€ 245",
            why: "Quiet luxury, layers over knits",
            image: denim,
            partner: false,
          },
        ],
      },
    ],
  },
  notyou: {
    verdict: "Not quite you.",
    score: "34% match with your wardrobe",
    story:
      "Imagine a glossy cobalt puffer. It is louder than everything around it: your collections lean heritage and quiet luxury, and this piece leans pop and sport. You wear it, but mostly on its own.",
    fit: [
      { name: "British heritage", level: "Weak", tone: "weak" },
      { name: "Quiet luxury", level: "Weak", tone: "weak" },
      {
        name: "Pop / sport",
        level: "Strong · not one of your styles",
        tone: "other",
      },
    ],
    tension:
      "The colour and the shine pull against everything else you own. Only two outfits manage to absorb it.",
    weight: {
      kind: "easy",
      label: "Easy to replace.",
      text: "Little depends on it. Two outfits use it and no collection relies on it; replacing it would bring the role closer to who you are.",
      facts: [
        ["2", "Outfits would lose it"],
        ["0", "Collections depend on it"],
        ["0", "Occasions left uncovered"],
      ],
    },
    intro: "Keep the warmth. Bring it closer to you.",
    directions: [
      {
        eyebrow: "Closer to you",
        title: "Same warmth, your language.",
        text: "The warmth is the part worth keeping; the shine and the cobalt are what pull against you. Quilted and waxed outerwear in olive and navy does the same job in the language your other pieces already speak.",
        products: [
          {
            brand: "Barbour",
            name: "Liddesdale Quilted",
            price: "€ 229",
            why: "Heritage cut, olive and navy",
            image: jacket,
            partner: true,
          },
          {
            brand: "Private White V.C.",
            name: "Down Field Jacket",
            price: "€ 750",
            why: "Warm without the shine",
            image: jacket,
            partner: false,
          },
          {
            brand: "Herno",
            name: "Laminar Down",
            price: "€ 690",
            why: "Quiet luxury, matte finish",
            image: wool,
            partner: false,
          },
        ],
      },
      {
        eyebrow: "Lower price",
        title: "The same role for less.",
        text: "You wear it for warmth, not for the statement. A matte, calm parka covers the same cold days, sits next to your knits without fighting them, and costs a fraction of a heritage piece.",
        products: [
          {
            brand: "Uniqlo",
            name: "Seamless Down Parka",
            price: "€ 129",
            why: "Matte, navy, minimal",
            image: wool,
            partner: true,
          },
          {
            brand: "Massimo Dutti",
            name: "Quilted Field Jacket",
            price: "€ 179",
            why: "Corduroy collar, olive",
            image: jacket,
            partner: false,
          },
          {
            brand: "COS",
            name: "Padded Wool Jacket",
            price: "€ 190",
            why: "Wool face, calm colour",
            image: knit,
            partner: false,
          },
        ],
      },
      {
        eyebrow: "Keep the colour",
        title: "Blue, but quieter.",
        text: "If the blue is what you love, it does not need a whole jacket. Worn small, under a waxed coat or at the neck, it becomes a signature instead of a contradiction.",
        products: [
          {
            brand: "Drake's",
            name: "Lambswool Crewneck",
            price: "€ 245",
            why: "The blue, in a quieter texture",
            image: knit,
            partner: true,
          },
          {
            brand: "Johnstons",
            name: "Cashmere Scarf",
            price: "€ 180",
            why: "A touch of colour on heritage pieces",
            image: knit,
            partner: false,
          },
          {
            brand: "Sunspel",
            name: "Merino Polo",
            price: "€ 155",
            why: "Cobalt under a waxed jacket",
            image: denim,
            partner: false,
          },
        ],
      },
    ],
  },
};

const caseOptions: ReadonlyArray<{ value: CaseKey; label: string }> = [
  { value: "you", label: "Sample: very you" },
  { value: "notyou", label: "Sample: not quite you" },
];

function WeightCard({ weight }: { weight: IdentityCase["weight"] }) {
  const hard = weight.kind === "hard";
  return (
    <div
      className={cn(
        "grid gap-space-xl rounded-lg p-space-xl lg:grid-cols-12 lg:items-end lg:gap-gutter",
        hard
          ? "bg-primary text-primary-foreground shadow-elevated"
          : "bg-primary-fixed text-on-primary-fixed",
      )}
    >
      <div className="flex flex-col gap-space-sm lg:col-span-7">
        <Eyebrow
          className={
            hard
              ? "text-primary-foreground/70"
              : "text-on-primary-fixed-variant"
          }
        >
          Its weight
        </Eyebrow>
        <h3 className="text-headline-xl text-inherit">{weight.label}</h3>
        <p
          className={cn(
            "max-w-xl text-body-md",
            hard
              ? "text-primary-foreground/70"
              : "text-on-primary-fixed-variant",
          )}
        >
          {weight.text}
        </p>
      </div>
      <dl className="grid grid-cols-3 gap-space-md lg:col-span-5">
        {weight.facts.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse gap-space-xs">
            <dt
              className={cn(
                "text-label-sm uppercase",
                hard
                  ? "text-primary-foreground/70"
                  : "text-on-primary-fixed-variant",
              )}
            >
              {label}
            </dt>
            <dd className="text-headline-lg text-inherit">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <a href="#" className="group flex flex-col gap-space-sm">
      <div className="relative aspect-3/4 overflow-hidden rounded-lg border border-border bg-surface-container">
        <img
          className="size-full object-cover transition duration-700 group-hover:scale-105"
          src={product.image}
          alt={`${product.brand} ${product.name}`}
        />
        {product.partner ? (
          <ImageBadge corner="top-right">Partner</ImageBadge>
        ) : null}
      </div>
      <span className="flex items-baseline justify-between gap-space-sm">
        <Eyebrow>{product.brand}</Eyebrow>
        <span className="text-body-md font-medium">{product.price}</span>
      </span>
      <span className="text-body-md font-medium">{product.name}</span>
      <span className="text-body-sm text-muted-foreground">{product.why}</span>
    </a>
  );
}

function Identity() {
  const [caseKey, setCaseKey] = useState<CaseKey>("you");
  const current = cases[caseKey];

  return (
    <Section id="identity">
      <SectionHeader
        eyebrow="Identity"
        title="What it says about you."
        description="How much it is you, how much it weighs, and where to go from here."
        actions={
          <SegmentedControl
            label="Sample case"
            options={caseOptions}
            value={caseKey}
            onChange={setCaseKey}
          />
        }
      />

      <Reveal className="flex flex-col gap-space-md py-space-xl lg:pb-20">
        <Eyebrow>Your identity</Eyebrow>
        <h3 className="text-headline-9xl text-primary-deep">
          {current.verdict}
        </h3>
        <span className="text-body-md text-muted-foreground">
          {current.score}
        </span>
      </Reveal>

      <div className="flex flex-col gap-16 lg:gap-20">
        <Reveal className="grid gap-space-xl lg:grid-cols-12 lg:gap-gutter">
          <p className="max-w-2xl text-body-lg lg:col-span-7">
            {current.story}
          </p>
          <div className="flex flex-col gap-space-md lg:col-span-5">
            <Eyebrow>Against your styles</Eyebrow>
            <ul className="flex flex-col border-t border-border">
              {current.fit.map((style) => (
                <li
                  key={style.name}
                  className="flex items-baseline justify-between gap-space-md border-b border-border py-space-sm"
                >
                  <span
                    className={cn(
                      "text-body-md",
                      style.tone === "weak" && "text-muted-foreground",
                      style.tone === "other" && "italic",
                    )}
                  >
                    {style.name}
                  </span>
                  <span className="text-body-sm text-muted-foreground">
                    {style.level}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-body-md text-muted-foreground">
              {current.tension}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <WeightCard weight={current.weight} />
        </Reveal>

        <div className="flex flex-col gap-space-xl">
          <div className="flex flex-wrap items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-sm">
              <Eyebrow>Where to go from here</Eyebrow>
              <h3 className="text-headline-md">{current.intro}</h3>
            </div>
            <span className="text-body-sm text-muted-foreground">
              Partner pieces are marked
            </span>
          </div>
          <div className="flex flex-col gap-16 lg:gap-20">
            {current.directions.map((direction) => (
              <Reveal key={`${caseKey}-${direction.eyebrow}`}>
                <Block
                  eyebrow={direction.eyebrow}
                  title={direction.title}
                  text={direction.text}
                >
                  <div className="grid grid-cols-2 gap-gutter md:grid-cols-3">
                    {direction.products.map((product) => (
                      <ProductCard
                        key={`${product.brand}-${product.name}`}
                        product={product}
                      />
                    ))}
                  </div>
                </Block>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// --- Technical analysis -------------------------------------------------------------------

function TechnicalAnalysis() {
  return (
    <Container className="pb-20">
      <details className="group border-y border-border">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-space-md py-space-lg">
          <span className="text-headline-md">Full technical analysis</span>
          <ChevronDown
            aria-hidden
            className="size-5 text-muted-foreground transition group-open:rotate-180"
          />
        </summary>
        <div className="grid gap-gutter pb-space-lg md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Material", "Waxed cotton shell, corduroy collar"],
            ["Colour", "Olive green, dark brown collar"],
            ["Construction", "Zip and storm flap, snap pockets"],
            ["Detected role", "Cold-weather outerwear anchor"],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-space-xs">
              <Eyebrow>{label}</Eyebrow>
              <span className="text-body-md">{value}</span>
            </div>
          ))}
        </div>
      </details>
    </Container>
  );
}

export function GarmentLab() {
  return (
    <>
      <Hero />
      <Usage />
      <Identity />
      <TechnicalAnalysis />
    </>
  );
}
