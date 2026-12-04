"use client";

import { ArrowRight, ChevronDown, GitBranch } from "lucide-react";
import { useState, type ReactNode } from "react";

import { buttonStyles } from "@/shared/components/koyun/button";
import { Card, ImageBadge, SpecRow } from "@/shared/components/koyun/card";
import {
  Container,
  Eyebrow,
  Section,
  SectionHeader,
} from "@/shared/components/koyun/layout";
import { cn } from "@/shared/lib/utils";

// Garment profile design lab. Sample data only: this page shapes the Koyun garment detail
// language before it is connected to backend data.

const photo = (key: string) =>
  `https://lh3.googleusercontent.com/aida-public/${key}`;

const jacket = photo(
  "AB6AXuA3Mj4_TBxFSPCKJjitVaCB3PKM8h9PJdtZZuUpadZnzjWMuiIvJp3ygerrK2EjLX0ea_wD5xWl-0LWYIyhTxVUlfdJYdOJzST4u5wegJ16sazTVVUOsP1nm1JpfSGMzoTy6-POszQxC-6c9Rfcf7KEmA7TSW5f7tO0IqlnsRzh9gUPcsJP6udyZK8ZndzsrzgH6PH7cGAvj7g_WuQzTdljfTEcmip7ODQoDasZ9vU",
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

const roles = [
  "Foundation Piece",
  "Seasonal Specialist",
  "Wardrobe Pillar",
] as const;
const styleAlignment = [
  ["Quiet Luxury", 92],
  ["British Heritage", 88],
  ["Classic Menswear", 84],
  ["Modern Minimalism", 61],
] as const;
const collectionAlignment = [
  ["Northern Autumn", 95],
  ["Quiet Architecture", 92],
  ["Essential Seven", 78],
] as const;
const months = [
  ["SEP", 3],
  ["OCT", 7],
  ["NOV", 10],
  ["DEC", 10],
  ["JAN", 10],
  ["FEB", 8],
  ["MAR", 4],
  ["APR", 1],
] as const;
const collections = [
  [
    "Northern Autumn",
    "95% alignment",
    "Muted wool, waxed cotton and structured outerwear for colder months.",
    "primary",
  ],
  [
    "Quiet Architecture",
    "92% alignment",
    "Precise silhouettes, restrained colour and clothes that hold the frame.",
    "dark",
  ],
  [
    "British Country",
    "88% alignment",
    "Weather-ready heritage pieces, sturdy textures and practical elegance.",
    "light",
  ],
] as const;
const outfits = [
  [
    "Client Architecture",
    "Formal meeting Ã‚Â· Worn 8 times",
    photo(
      "AB6AXuDCRr47ZUEDY2Q4AOPBP9OLIEF_Nh8OVmWyO9irRRloZsBcXw1Ym2WDeu7D-5HUTTg9VFHo_LBeqRaZU4Gapzl_9xagQ68vetG_ZZt4h95AhCm34Jwd3MqNVNkf1nPowSCWXO1v4NqA_o8Ul14I3oiDs9zIFC0JRoUk2xDn8GseqGpLACl1imiaVJest_ovu8LaWB_-ZJXE5yYc2i3_kmQgXlw4QmCD7IQKw7pFbrY",
    ),
  ],
  [
    "Rainy Studio Commute",
    "Wet cold Ã‚Â· Worn 6 times",
    photo(
      "AB6AXuB9Ld-dil2GW8mFCdQsJydx6McEXnJjJ_3K90AUpQgzOj90Sz4ba2AiD7ZDWj56I15kKl0a_2TqpcRXKfEYuEOpB-rtawZnNd4-upoe6H2oGzybif4cs-WL7TazXq5AlxBkj8i8eDAoR0-JT7hhhL2dGBs9omy8QnQUTQDzvRIEzNLEh_hNsBXTO0L5AbW61bjAHj0pUxkU4qNlcCHVWJrr4Ez2vU0VQKOaxfuQs3M",
    ),
  ],
  [
    "Sunday Gallery Walk",
    "Weekend cultural Ã‚Â· Worn 4 times",
    photo(
      "AB6AXuDqi7UMwTNvoJpNFz_7pwyhA9uyflDq4bKdFwUfgPTr1jJTyITQG3wGWX57ZnIDhZndgk49XJbmlhfdriYOEoLDgXLvPA3Oe2Kmnk4duSrNqVqGRqniIgJoqJYipyobtJ-aunWn6uFBQg6IxmwE4qfXs7by1xWO5el9je1ZE4n64iLM3KzQ4L8UUzBXqM3BTLyzFNnRH6-aXYmVhByiKMklQLMFbn-LxagP-8mDDw4",
    ),
  ],
] as const;
const sameRole = [
  ["Barbour Ashby", "92% match"],
  ["Belstaff Trialmaster", "89% match"],
  ["Private White Wax Jacket", "87% match"],
] as const;
const valueAlternatives = [
  ["Massimo Dutti", "82% match"],
  ["Mango Selection", "79% match"],
  ["Zara Limited", "75% match"],
] as const;
const styleMoves = [
  [
    "To move more Heritage",
    ["Barbour Bedale", "Cordings Field Jacket", "Walker Slater Tweed"],
  ],
  ["To move more Quiet Luxury", ["Loro Piana", "Valstar", "Aurelien"]],
  ["To move more Classic British", ["Chrysalis", "Grenfell", "Private White"]],
] as const;
type NetworkMode = "natural" | "relationship" | "isolation";

type NetworkNode = {
  id: string;
  title: string;
  shortTitle: string;
  kind: "Garment" | "Outfit" | "Collection" | "Occasion";
  affinity: string;
  description: string;
  position: string;
  tone: "inner" | "middle" | "outer" | "muted";
  image?: string;
  resonant: boolean;
};

const networkModes: ReadonlyArray<{
  value: NetworkMode;
  label: string;
  description: string;
}> = [
  {
    value: "natural",
    label: "Natural network",
    description: "Current lens: natural wardrobe relationships",
  },
  {
    value: "relationship",
    label: "Relationship field",
    description: "Current lens: strongest compatibility paths",
  },
  {
    value: "isolation",
    label: "Core isolation",
    description: "Current lens: only the strongest role connections",
  },
];

const networkNodes: readonly NetworkNode[] = [
  {
    id: "twisted-chino",
    title: "Raw Selvedge Denim",
    shortTitle: "Raw Denim",
    kind: "Garment",
    affinity: "96% Pull",
    description:
      "Grounds the jacket with a relaxed utilitarian base and keeps the silhouette from feeling too formal.",
    position: "left-[36%] top-[32%]",
    tone: "inner",
    image: photo(
      "AB6AXuBT3ger6SxF6IK3Q41R5Qve7wr6DK6dJX_NbNiZex0HwqGPlwgUVeTo9MwJ15Z-Eq6CEH8GxbOD6mQZTcK30APgjITkyd_E7W40Dghu2v95kT5LkMBO-4oqEuQb2hB4wlJT8TzTZkg381ERxu4LNGp6FkcuIihv4OWpc3HkCqiD_hek6ePSS89jDiNR1zol9tCLgMEYRm7nAkat9OSEpyJdC-T1pcOSoMlMGXkQPrQ",
    ),
    resonant: true,
  },
  {
    id: "row-knit",
    title: "The Row Knit",
    shortTitle: "The Row Knit",
    kind: "Garment",
    affinity: "94% Pull",
    description:
      "Softens the field jacket and pushes it toward quiet luxury without losing winter utility.",
    position: "left-[63%] top-[35%]",
    tone: "inner",
    image: photo(
      "AB6AXuBjrjXm9AG_Pzy5tZ1Tw8p9ZtOkvUt7fMa2YDbQCCUY79oBl0vrC-iLVUXYLU-Fxboa1rlfi4FFp2Wm_8dUKM92FrmOH-FBjWdYnhhiOZe5L7c6Q0zOiv7u2paUboKfRpD9dbaDS_IolkNT-nMc23Z6yi_kqzu7b0L2JFJ5CZSWxBprtn3DCe6k6et992Dc6yQypnvYGT9jq6k2uYkRGtoFI78zswjODHZPXIWWiiQ",
    ),
    resonant: true,
  },
  {
    id: "alden",
    title: "Alden 990",
    shortTitle: "Alden 990",
    kind: "Garment",
    affinity: "92% Pull",
    description:
      "Adds polished weight below the jacket and turns wet-weather dressing into classic menswear.",
    position: "left-[40%] top-[66%]",
    tone: "inner",
    image: photo(
      "AB6AXuArDLyjK8a2DRl5cyw_J7pWYEu5-MwWpaZ0x1zYBphoJnubv1QKzPv9Qi08_2avpUGqP-uAPvYwjjNHz98dDNZY_Ege-O7nsnWzquiYWFT1Xh38UO1PYVV-LH8WfZ_w0kcU9vN_-0kgkKUeNld-HOjPgOKIq254ap4kEwax4F6lm6iycfMHDFwgCJ2MRyLCPXre_yLsPtQ5XuGF4uK4G0CQXKmlMBZN8f2kqdWhlIc",
    ),
    resonant: true,
  },
  {
    id: "boiled-wool",
    title: "Boiled Wool Trouser",
    shortTitle: "Boiled Wool",
    kind: "Garment",
    affinity: "88% Pull",
    description:
      "A softer companion that keeps the outfit warm while reducing the jacket's ruggedness.",
    position: "left-[66%] top-[62%]",
    tone: "inner",
    image: photo(
      "AB6AXuC4SYQcaufG5xCF1HT0lDm1KJUN9EQlkRnhmXgRTtAUrD83jEfrWMRb-q7GWXPrNUA0RL-mSu3fYVtrQKCyd_v5t2D-kk-o_eoOnu9iGFIWWFh4gs0pKtv06fPAweuwk8oKOL0OcqdNcYLfat3c4c-b7K7mLhMol5z4ZhLzkHMXS_ReGt73AUIA_98VnMEJL8gBzMCO5xJiZbPYl3oQCMwP5OOc0IWeACO16bsRg6A",
    ),
    resonant: true,
  },
  {
    id: "client-architecture",
    title: "Client Architecture Ensemble",
    shortTitle: "Client Architecture",
    kind: "Outfit",
    affinity: "Used 8x",
    description:
      "Primary smart-casual winter silhouette for client meetings and decisive days.",
    position: "left-[24%] top-[20%]",
    tone: "middle",
    resonant: true,
  },
  {
    id: "northern-autumn",
    title: "Northern Autumn Capsule",
    shortTitle: "Northern Autumn",
    kind: "Collection",
    affinity: "95% Core",
    description:
      "The collection where this jacket behaves as the everyday weather anchor.",
    position: "left-[70%] top-[18%]",
    tone: "middle",
    resonant: true,
  },
  {
    id: "quiet-architecture",
    title: "Quiet Architecture Capsule",
    shortTitle: "Quiet Architecture",
    kind: "Collection",
    affinity: "92% Core",
    description:
      "A structural capsule where the jacket adds utility without breaking the calm silhouette.",
    position: "left-[26%] top-[78%]",
    tone: "middle",
    resonant: true,
  },
  {
    id: "sunday-walk",
    title: "Sunday Gallery Walk",
    shortTitle: "Sunday Walk",
    kind: "Outfit",
    affinity: "Leisure",
    description:
      "A softer weekend use: lower formality, still coherent with the jacket's heritage role.",
    position: "left-[68%] top-[80%]",
    tone: "muted",
    resonant: false,
  },
  {
    id: "gallery-opening",
    title: "Winter Gallery Opening",
    shortTitle: "Winter Gallery Opening",
    kind: "Occasion",
    affinity: "Context 98%",
    description:
      "Low evening temperature, quiet cultural pace and enough texture to justify the jacket.",
    position: "left-[14%] top-[10%]",
    tone: "outer",
    resonant: true,
  },
  {
    id: "zurich-board",
    title: "Zurich Formal Board",
    shortTitle: "Zurich Formal Board",
    kind: "Occasion",
    affinity: "Context 100%",
    description:
      "Cold formal context where the jacket's utility and authority both matter.",
    position: "left-[80%] top-[10%]",
    tone: "outer",
    resonant: true,
  },
  {
    id: "rainy-commute",
    title: "Rainy Studio Commute",
    shortTitle: "Rainy Studio Commute",
    kind: "Occasion",
    affinity: "Context 75%",
    description:
      "Useful, but less identity-defining: practical wet-weather transit rather than a signature moment.",
    position: "left-[18%] top-[90%]",
    tone: "outer",
    resonant: false,
  },
  {
    id: "weekend-countryside",
    title: "Weekend Countryside",
    shortTitle: "Weekend Countryside",
    kind: "Occasion",
    affinity: "Context 60%",
    description:
      "Possible, but the jacket starts to feel more urban than countryside utility.",
    position: "left-[78%] top-[90%]",
    tone: "outer",
    resonant: false,
  },
] as const;

function RoleBadge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-sm border border-primary bg-primary px-space-sm py-space-xs text-tech-sm text-primary-foreground">
      {children}
    </span>
  );
}

function Metric({
  label,
  value,
  note,
}: {
  label: string;
  value: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-space-xs rounded-lg border border-border bg-background p-space-md">
      <span className="text-tech-sm text-muted-foreground">{label}</span>
      <span className="text-headline-md">{value}</span>
      {note ? (
        <span className="text-body-sm text-muted-foreground">{note}</span>
      ) : null}
    </div>
  );
}

function AlignmentBar({ name, value }: { name: string; value: number }) {
  return (
    <div className="flex flex-col gap-space-xs">
      <div className="flex items-center justify-between gap-space-md text-body-md">
        <span>{name}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-container-high">
        <div
          className="h-full rounded-full bg-primary-deep"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function RecommendationList({
  title,
  items,
}: {
  title: string;
  items: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <div className="flex flex-col gap-space-sm">
      <h3 className="text-headline-sm">{title}</h3>
      <dl className="flex flex-col gap-space-sm">
        {items.map(([name, match]) => (
          <div
            key={name}
            className="flex items-center justify-between border-b border-border pb-space-sm last:border-b-0 last:pb-0"
          >
            <dt className="text-body-md">{name}</dt>
            <dd className="text-tech-sm text-muted-foreground">{match}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Hero() {
  const [active, setActive] = useState(0);
  const current = portraits[active] ?? portraits[0];
  const compatibleItems = [
    { name: "White Oxford Shirt", kind: "Shirt", color: "#f4f4f2" },
    { name: "Burgundy Crew Neck", kind: "Knitwear", color: "#5d1d2b" },
    { name: "Camel Chinos", kind: "Trouser", color: "#c29b68" },
    { name: "Dark Denim", kind: "Jeans", color: "#1e2a38" },
    { name: "Brown Boots", kind: "Footwear", color: "#4a2e1d" },
  ] as const;

  return (
    <Container className="py-space-xl">
      <a href="#" className={buttonStyles("link", "mb-space-lg self-start")}>
        Back to wardrobe
      </a>

      <div className="grid items-start gap-space-xl lg:grid-cols-12">
        <section className="flex flex-col gap-space-md lg:sticky lg:top-space-xl lg:col-span-5">
          <div className="group relative overflow-hidden rounded-xl border border-border bg-surface-container-lowest shadow-elevated">
            <div className="absolute left-space-md top-space-md z-10">
              <span className="inline-flex items-center gap-space-xs rounded-md border border-white/50 bg-background/75 px-space-sm py-space-xs text-tech-sm text-foreground shadow-md backdrop-blur-xl">
                <span className="text-muted-foreground">Importance</span>
                <span>92</span>
                <span className="text-muted-foreground">/ 100</span>
              </span>
            </div>
            <div className="absolute right-space-md top-space-md z-10">
              <span className="inline-flex rounded-md bg-primary px-space-sm py-space-xs text-tech-sm text-primary-foreground shadow-md">
                Hard to replace
              </span>
            </div>
            <div className="relative aspect-3/4 overflow-hidden bg-surface-container">
              <img
                className="size-full object-cover transition duration-700 group-hover:scale-[1.02]"
                src={current.src}
                alt={`Waxed cotton field jacket, ${current.label.toLowerCase()}`}
              />

              <div className="absolute inset-x-space-md bottom-space-md z-20 hidden transition duration-300 lg:grid lg:grid-cols-4 lg:gap-space-sm">
                {portraits.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={index === active}
                    aria-label={item.label}
                    className={cn(
                      "aspect-square overflow-hidden rounded-lg border bg-background/40 shadow-md backdrop-blur-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      index === active
                        ? "border-primary opacity-100 ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "border-white/40 opacity-50 hover:opacity-100",
                    )}
                  >
                    <img
                      className="size-full object-cover"
                      src={item.src}
                      alt=""
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-space-sm lg:hidden">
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
                    ? "border-primary opacity-100 ring-2 ring-primary ring-offset-2 ring-offset-background"
                    : "border-border opacity-70 hover:opacity-100",
                )}
              >
                <img className="size-full object-cover" src={item.src} alt="" />
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-space-lg lg:col-span-7">
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between gap-space-md">
              <Eyebrow>Barbour</Eyebrow>
              <div className="flex items-center gap-space-md">
                <a href="#" className={buttonStyles("link")}>
                  Edit details
                </a>
                <a href="#" className={buttonStyles("link", "text-destructive")}>
                  Delete
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-space-xs">
              <h1 className="text-headline-xl">Ashby Wax Jacket</h1>
              <p className="max-w-2xl text-body-lg text-muted-foreground">
                The jacket that anchors most of your British Heritage
                combinations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              {[
                "British Heritage",
                "Smart Casual",
                "Rain Ready",
                "Autumn / Winter",
                "Core Outerwear",
              ].map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    "rounded-full border px-space-sm py-space-xs text-label-md",
                    tag === "British Heritage"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface-container-low text-foreground",
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-space-md flex flex-col gap-space-lg">
              <dl className="flex flex-col gap-space-sm">
                <SpecRow label="Size" value="M" />
                <SpecRow label="Season" value="Autumn / Winter" />
                <SpecRow label="Worn" value="18 times" />
                <SpecRow label="In outfits" value="14" />
                <SpecRow label="In collections" value="3" />
              </dl>

              <div className="flex flex-wrap gap-space-sm">
                <button type="button" className={buttonStyles()}>
                  Log outfit today
                </button>
                <a href="#style-it" className={buttonStyles("secondary")}>
                  See how to style it
                </a>
              </div>

              <div className="flex flex-col">
                {[
                  [
                    "Details",
                    "Classic Barbour field jacket in waxed cotton, corduroy collar, two-way zip with press-stud storm flap, bellows pockets.",
                  ],
                  [
                    "Fabric & care",
                    "6 oz Sylkoil waxed cotton, tartan lining. Sponge clean only; re-wax once a year.",
                  ],
                  [
                    "Wear memory",
                    "Worn 18 times, mostly on wet autumn mornings. Last worn 4 days ago.",
                  ],
                ].map(([title, text]) => (
                  <details key={title} className="group border-t border-border py-space-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-label-md uppercase">
                      {title}
                      <ChevronDown aria-hidden className="size-4 transition group-open:rotate-180" />
                    </summary>
                    <p className="pt-space-sm text-body-md text-muted-foreground">{text}</p>
                  </details>
                ))}
              </div>


            </div>

            <div className="mt-space-sm flex flex-col gap-space-md rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
              <div className="flex items-start justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <span className="text-tech-sm text-muted-foreground">
                    Stylistic phenotype
                  </span>
                  <h2 className="text-headline-sm">
                    Aesthetic DNA Deconstruction
                  </h2>
                  <p className="max-w-xl text-body-md text-muted-foreground">
                    Multi-dimensional style profile calculated across your
                    wardrobe database.
                  </p>
                </div>
                <span className="hidden text-tech-sm text-muted-foreground sm:inline">
                  Latent Vector Decomposition
                </span>
              </div>

              <div className="flex flex-col gap-space-sm">
                {[
                  ["Quiet Luxury", 98, "bg-primary"],
                  ["Classic Architecture", 92, "bg-primary"],
                  [
                    "British Heritage / Savile Tailoring",
                    74,
                    "bg-surface-tint",
                  ],
                  ["Avant-Garde Minimalism", 68, "bg-secondary"],
                  ["Rugged Outdoor", 32, "bg-outline-variant"],
                ].map(([name, value, fill]) => (
                  <div key={name} className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between gap-space-md text-label-sm">
                      <span>{name}</span>
                      <span className="text-tech-sm text-foreground">
                        {value}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-container-high">
                      <div
                        className={cn("h-full rounded-full", fill)}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-space-sm border-t border-border pt-space-sm text-tech-sm text-muted-foreground sm:grid-cols-2">
                <span>Primary harmonic: Unlined Double-Faced Waxed Cotton</span>
                <span>Entropy: 0.12 (Ultra-Focused)</span>
              </div>
            </div>
          </div>

          <section className="rounded-xl border border-border bg-surface-container-lowest p-space-md shadow-sm">
            <div className="mb-space-sm flex items-center justify-between gap-space-md">
              <div>
                <h2 className="text-headline-sm">
                  Style it &amp; wardrobe intelligence
                </h2>
                <p className="text-body-sm text-muted-foreground">
                  Ready combinations from pieces already in your wardrobe.
                </p>
              </div>
              <span className="text-tech-sm text-primary">5 main pairings</span>
            </div>
            <div className="border-t border-border pt-space-md">
              <div className="mb-space-sm flex items-center justify-between gap-space-md">
                <span className="text-label-sm uppercase text-muted-foreground">
                  Works well with
                </span>
                <span className="text-tech-sm text-muted-foreground">
                  Prendas afines
                </span>
              </div>
              <div className="flex flex-wrap gap-space-sm">
                {compatibleItems.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-space-sm rounded-lg border border-border bg-surface-container-low px-space-sm py-space-xs text-label-md transition hover:bg-surface-container"
                  >
                    <span
                      className="size-3 rounded-full border border-border"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.name}</span>
                    <span className="text-tech-sm text-muted-foreground">
                      {item.kind}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-space-md border-t border-border pt-space-md">
              <div className="mb-space-sm flex items-center justify-between gap-space-md">
                <span className="text-label-sm uppercase text-muted-foreground">
                  Appears in outfits
                </span>
                <span className="rounded-sm bg-surface-container px-space-sm py-space-xs text-tech-sm text-muted-foreground">
                  14 outfits available
                </span>
              </div>
              <div className="grid gap-space-sm md:grid-cols-3">
                {outfits.map(([title, meta, image], index) => (
                  <article
                    key={title}
                    className="overflow-hidden rounded-lg border border-border bg-surface-container-low transition hover:border-primary/40"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
                      <img
                        className="size-full object-cover"
                        src={image}
                        alt={title}
                      />
                      <ImageBadge tone="primary">Outfit {index + 1}</ImageBadge>
                    </div>
                    <div className="flex flex-col gap-space-xs p-space-sm">
                      <span className="text-label-md text-foreground">
                        {title}
                      </span>
                      <span className="text-tech-sm text-muted-foreground">
                        {meta}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </section>
      </div>
    </Container>
  );
}
function IdentityMatch() {
  return (
    <Section tone="muted">
      <div className="grid gap-space-xl lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader
            eyebrow="Identity match"
            title="How closely this garment represents you."
            description="It reinforces your heritage and quiet luxury profiles without becoming a loud statement piece."
          />
          <div className="rounded-lg bg-primary p-space-lg text-primary-foreground shadow-elevated">
            <span className="text-tech-sm opacity-70">Identity Match</span>
            <p className="mt-space-xs text-headline-xl text-inherit">91%</p>
          </div>
        </div>
        <div className="grid gap-gutter lg:col-span-8 md:grid-cols-2">
          <Card>
            <h3 className="text-headline-sm">Style alignment</h3>
            <div className="flex flex-col gap-space-md">
              {styleAlignment.map(([name, value]) => (
                <AlignmentBar key={name} name={name} value={value} />
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-headline-sm">Most aligned collections</h3>
            <div className="flex flex-col gap-space-md">
              {collectionAlignment.map(([name, value]) => (
                <AlignmentBar key={name} name={name} value={value} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}

function NetworkNode({
  node,
  mode,
  active,
  onActivate,
}: {
  node: NetworkNode;
  mode: NetworkMode;
  active: boolean;
  onActivate: (node: NetworkNode) => void;
}) {
  const dimmed = mode === "isolation" && !node.resonant;
  const highlighted = mode === "relationship" && node.resonant;
  const isImageNode = node.kind === "Garment" && node.image;

  if (isImageNode) {
    return (
      <button
        type="button"
        onMouseEnter={() => onActivate(node)}
        onFocus={() => onActivate(node)}
        onClick={() => onActivate(node)}
        className={cn(
          "absolute z-20 -translate-x-1/2 -translate-y-1/2 transition duration-500 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          node.position,
          dimmed && "opacity-20 grayscale",
          highlighted && "drop-shadow-lg",
        )}
      >
        <span
          className={cn(
            "flex items-center gap-space-sm rounded-full border bg-surface-container-lowest p-space-xs pr-space-md shadow-elevated",
            active ? "border-primary" : "border-border",
          )}
        >
          <img
            className="size-10 rounded-full border border-border object-cover"
            src={node.image}
            alt=""
          />
          <span className="flex flex-col text-left">
            <span className="text-label-sm text-ink">{node.shortTitle}</span>
            <span className="text-tech-sm text-primary">{node.affinity}</span>
          </span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onMouseEnter={() => onActivate(node)}
      onFocus={() => onActivate(node)}
      onClick={() => onActivate(node)}
      className={cn(
        "absolute z-20 -translate-x-1/2 -translate-y-1/2 transition duration-500 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        node.position,
        dimmed && "opacity-20 grayscale",
        highlighted && "drop-shadow-lg",
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-space-xs rounded-full border px-space-sm py-space-xs shadow-sm",
          active ? "border-primary" : "border-border",
          node.tone === "middle" && "bg-surface-container-high text-ink",
          node.tone === "outer" &&
            "bg-background/90 text-muted-foreground backdrop-blur",
          node.tone === "muted" &&
            "bg-surface-container-high text-muted-foreground",
        )}
      >
        <span
          className={cn(
            "size-2 rounded-full",
            node.resonant ? "bg-primary" : "bg-secondary",
          )}
        />
        <span className="text-label-sm">{node.shortTitle}</span>
        <span className="rounded-sm bg-primary px-space-xs text-tech-sm text-primary-foreground">
          {node.kind}
        </span>
      </span>
    </button>
  );
}

function WardrobeNetwork() {
  const [mode, setMode] = useState<NetworkMode>("natural");
  const [activeNode, setActiveNode] = useState<NetworkNode>(networkNodes[0]);
  const currentMode =
    networkModes.find((item) => item.value === mode) ?? networkModes[0];

  return (
    <Section>
      <SectionHeader
        eyebrow="Wardrobe network"
        title="Works especially well with"
        description="A radial map of the garments, outfits, collections and occasions that depend on this piece. Distance means practical compatibility, not decoration."
      />
      <Card className="overflow-hidden p-0">
        <div className="flex flex-col justify-between gap-space-md border-b border-border bg-surface-container-low p-space-lg lg:flex-row lg:items-center">
          <div className="flex items-start gap-space-sm">
            <GitBranch
              aria-hidden
              className="mt-space-xs size-5 text-primary"
            />
            <div className="flex flex-col gap-space-xs">
              <h3 className="text-headline-sm">Red de combinaciones</h3>
              <p className="text-tech-sm text-muted-foreground">
                Radial distance represents wardrobe compatibility and repeated
                use.
              </p>
            </div>
          </div>
          <div className="inline-flex flex-wrap gap-space-xs rounded-lg border border-border bg-surface-container-highest p-space-xs">
            {networkModes.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setMode(item.value)}
                className={cn(
                  "rounded-md px-space-sm py-space-xs text-label-sm transition",
                  mode === item.value
                    ? "bg-primary text-primary-foreground shadow-elevated"
                    : "text-muted-foreground hover:bg-surface-container-low hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative h-[620px] overflow-hidden bg-surface-container-lowest select-none">
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,var(--outline)_1px,transparent_0)] [background-size:32px_32px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(44,62,45,0.08)_0%,rgba(245,243,239,0)_70%)] opacity-80" />
          <svg
            className="absolute inset-0 size-full text-border"
            aria-hidden
            preserveAspectRatio="none"
          >
            <ellipse
              cx="50%"
              cy="50%"
              rx="180"
              ry="140"
              fill="none"
              stroke="currentColor"
              strokeDasharray="3 4"
              strokeOpacity="0.75"
              strokeWidth="1.2"
            />
            <ellipse
              cx="50%"
              cy="50%"
              rx="330"
              ry="220"
              fill="none"
              stroke="currentColor"
              strokeDasharray="2 4"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <ellipse
              cx="50%"
              cy="50%"
              rx="480"
              ry="285"
              fill="none"
              stroke="currentColor"
              strokeDasharray="2 6"
              strokeOpacity="0.4"
              strokeWidth="0.8"
            />
            <line
              x1="50%"
              y1="50%"
              x2="38%"
              y2="35%"
              stroke="var(--primary)"
              strokeDasharray="2 2"
              strokeOpacity="0.35"
            />
            <line
              x1="50%"
              y1="50%"
              x2="62%"
              y2="38%"
              stroke="var(--primary)"
              strokeDasharray="2 2"
              strokeOpacity="0.35"
            />
            <line
              x1="50%"
              y1="50%"
              x2="42%"
              y2="65%"
              stroke="var(--primary)"
              strokeDasharray="2 2"
              strokeOpacity="0.35"
            />
            <line
              x1="50%"
              y1="50%"
              x2="68%"
              y2="62%"
              stroke="var(--primary)"
              strokeDasharray="2 2"
              strokeOpacity="0.35"
            />
          </svg>

          <div className="absolute left-space-lg top-space-md flex flex-col gap-space-xs text-tech-sm text-muted-foreground">
            <span className="flex items-center gap-space-xs">
              <span className="h-px w-4 bg-primary" />
              Inner: relational garments
            </span>
            <span className="flex items-center gap-space-xs">
              <span className="h-px w-4 bg-outline" />
              Middle: outfits and collections
            </span>
            <span className="flex items-center gap-space-xs">
              <span className="h-px w-4 bg-outline-variant" />
              Outer: occasions and contexts
            </span>
          </div>

          <button
            type="button"
            onMouseEnter={() =>
              setActiveNode({
                id: "center",
                title: "Ashby Wax Jacket",
                shortTitle: "Ashby Wax Jacket",
                kind: "Garment",
                affinity: "Importance 92 / 100",
                description:
                  "The central weather and identity anchor for this part of the wardrobe.",
                position: "",
                tone: "inner",
                image: jacket,
                resonant: true,
              })
            }
            className="absolute left-1/2 top-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-space-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="absolute size-44 rounded-full border border-primary/20 animate-ping" />
            <span className="absolute size-36 rounded-full bg-primary/10 blur-md" />
            <span className="relative size-36 rounded-full border-2 border-primary bg-background p-space-xs shadow-elevated transition duration-500 hover:scale-105">
              <img
                className="size-full rounded-full object-cover"
                src={jacket}
                alt="Ashby Wax Jacket"
              />
              <span className="absolute -bottom-space-xs left-1/2 -translate-x-1/2 rounded-sm bg-primary px-space-sm py-space-xs text-tech-sm text-primary-foreground shadow-elevated">
                Foundation
              </span>
            </span>
            <span className="rounded-full border border-border bg-background/90 px-space-sm py-space-xs text-center shadow-elevated backdrop-blur">
              <span className="block text-label-md text-ink">
                Ashby Wax Jacket
              </span>
              <span className="block text-tech-sm text-muted-foreground">
                Core piece Ã‚Â· 92 / 100
              </span>
            </span>
          </button>

          {networkNodes.map((node) => (
            <NetworkNode
              key={node.id}
              node={node}
              mode={mode}
              active={activeNode.id === node.id}
              onActivate={setActiveNode}
            />
          ))}

          <div className="absolute bottom-space-md left-space-lg z-30 max-w-sm rounded-lg border border-border bg-background/95 p-space-md shadow-elevated backdrop-blur">
            <div className="mb-space-xs flex items-center justify-between gap-space-md">
              <span className="text-tech-sm text-primary">
                {activeNode.kind}
              </span>
              <span className="rounded-sm bg-primary/10 px-space-xs py-space-xs text-tech-sm text-primary">
                {activeNode.affinity}
              </span>
            </div>
            <h4 className="text-headline-sm">{activeNode.title}</h4>
            <p className="mt-space-xs text-body-sm text-muted-foreground">
              {activeNode.description}
            </p>
          </div>

          <div className="absolute bottom-space-md right-space-lg z-30 rounded-lg border border-border bg-background/85 px-space-md py-space-xs text-tech-sm text-muted-foreground shadow-elevated backdrop-blur">
            {currentMode.description}
          </div>
        </div>
      </Card>
    </Section>
  );
}
function ImpactAndSeason() {
  return (
    <Section tone="muted">
      <div className="grid gap-gutter lg:grid-cols-2">
        <Card elevated className="justify-between">
          <div className="flex flex-col gap-space-sm">
            <Eyebrow>Wardrobe impact</Eyebrow>
            <h2 className="text-headline-lg">If this garment disappeared</h2>
            <p className="text-body-md text-muted-foreground">
              The loss would remove a quiet structural piece from several
              cold-weather looks.
            </p>
          </div>
          <div className="grid gap-space-md sm:grid-cols-3">
            <Metric label="Outfits affected" value="21" />
            <Metric label="Collections impacted" value="3" />
            <Metric label="Occasions uncovered" value="2" />
          </div>
          <div className="flex flex-wrap gap-space-sm">
            {collections.map(([title]) => (
              <span
                key={title}
                className="rounded-lg border border-border bg-background px-space-sm py-space-xs text-label-md"
              >
                {title}
              </span>
            ))}
          </div>
        </Card>
        <Card elevated className="gap-space-lg bg-surface-container-low">
          <div className="flex flex-col gap-space-xs">
            <Eyebrow>Annual cycle</Eyebrow>
            <h2 className="text-headline-lg">Seasonal Wear Velocity</h2>
            <p className="max-w-xl text-body-md text-muted-foreground">
              Concentrated rotation between October and March. Currently
              entering its historical peak wear window.
            </p>
          </div>

          <div className="relative min-h-56 overflow-hidden rounded-lg bg-surface-container-low px-space-md pb-space-sm pt-space-md">
            <svg
              viewBox="0 0 520 220"
              className="h-56 w-full overflow-visible"
              aria-hidden
            >
              <line
                x1="30"
                x2="490"
                y1="150"
                y2="150"
                className="stroke-border"
                strokeWidth="1"
              />
              <line
                x1="30"
                x2="490"
                y1="100"
                y2="100"
                className="stroke-border"
                strokeDasharray="2 4"
                strokeWidth="1"
              />
              <line
                x1="30"
                x2="490"
                y1="50"
                y2="50"
                className="stroke-border"
                strokeDasharray="2 4"
                strokeWidth="1"
              />
              <path
                d="M 50 150 C 95 142, 115 110, 155 82 C 205 48, 265 37, 310 50 C 370 66, 425 100, 470 146 L 470 150 L 50 150 Z"
                className="fill-primary opacity-10"
              />
              <path
                d="M 50 150 C 95 142, 115 110, 155 82 C 205 48, 265 37, 310 50 C 370 66, 425 100, 470 146"
                fill="none"
                stroke="var(--primary-deep)"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <circle cx="285" cy="45" r="6" className="fill-primary-deep" />
              <text
                x="285"
                y="30"
                textAnchor="middle"
                className="fill-foreground font-mono text-[13px]"
              >
                Peak (6 wears/mo)
              </text>
              {months.slice(0, 6).map(([month], index) => (
                <text
                  key={month}
                  x={50 + index * 84}
                  y="175"
                  textAnchor="middle"
                  className={cn(
                    "font-mono text-[13px]",
                    index >= 2 && index <= 4
                      ? "fill-primary-deep font-semibold"
                      : "fill-muted-foreground",
                  )}
                >
                  {month}
                </text>
              ))}
            </svg>
          </div>
        </Card>
      </div>
    </Section>
  );
}

function CollectionsAndOutfits() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Evidence"
        title="Where it lives, and how it is used."
        description="Collections explain the garment's world. Outfits prove that it earns its place."
      />
      <div className="flex flex-col gap-space-xl">
        <div className="grid gap-gutter md:grid-cols-3">
          {collections.map(([title, alignment, description, tone]) => (
            <article
              key={title}
              className={cn(
                "flex min-h-64 flex-col justify-between gap-space-lg rounded-lg border border-border p-space-lg shadow-elevated",
                tone === "primary" && "bg-primary text-primary-foreground",
                tone === "dark" && "bg-tertiary text-on-tertiary",
                tone === "light" && "bg-surface-container-high text-foreground",
              )}
            >
              <div>
                <span className="text-tech-sm opacity-70">{alignment}</span>
                <h3 className="text-headline-md text-inherit">{title}</h3>
              </div>
              <p className="text-body-md opacity-80">{description}</p>
              <a
                href="#"
                className="inline-flex items-center gap-space-sm text-label-md underline underline-offset-3"
              >
                Open collection <ArrowRight aria-hidden className="size-4" />
              </a>
            </article>
          ))}
        </div>
        <div className="flex flex-col gap-space-lg">
          <div>
            <Eyebrow>Used in 14 outfits</Eyebrow>
            <h2 className="text-headline-lg">
              Outfits built with this garment
            </h2>
          </div>
          <div className="grid gap-gutter md:grid-cols-3">
            {outfits.map(([title, meta, image]) => (
              <Card key={title} tone="muted" className="p-space-md">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-surface-container">
                  <img
                    className="size-full object-cover"
                    src={image}
                    alt={title}
                  />
                  <ImageBadge tone="primary">Outfit</ImageBadge>
                </div>
                <div>
                  <span className="text-tech-sm text-muted-foreground">
                    {meta}
                  </span>
                  <h3 className="text-headline-sm">{title}</h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function FutureEvolution() {
  return (
    <Section tone="muted">
      <SectionHeader
        eyebrow="Future & evolution"
        title="What to do with this role next."
        description="Replacement is only one path. The more Koyun answer is whether to preserve the role, upgrade it or move the wardrobe in a new direction."
      />
      <div className="grid gap-gutter lg:grid-cols-12">
        <Card elevated className="lg:col-span-7">
          <div className="grid gap-gutter md:grid-cols-2">
            <RecommendationList title="Same role" items={sameRole} />
            <RecommendationList
              title="Value alternatives"
              items={valueAlternatives}
            />
          </div>
        </Card>
        <Card elevated className="lg:col-span-5">
          <h3 className="text-headline-sm">Style evolution</h3>
          <div className="flex flex-col gap-space-md">
            {styleMoves.map(([title, items]) => (
              <div
                key={title}
                className="rounded-lg bg-surface-container-low p-space-md"
              >
                <span className="text-tech-sm text-muted-foreground">
                  {title}
                </span>
                <ul className="mt-space-sm flex flex-col gap-space-xs text-body-md">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Section>
  );
}

function TechnicalAnalysis() {
  return (
    <Container className="pb-space-xl">
      <details className="group overflow-hidden rounded-lg border border-border bg-surface-container-low">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-space-md px-space-lg py-space-md transition hover:bg-surface-container">
          <span className="flex flex-col gap-space-xs">
            <span className="text-headline-sm">
              View full technical analysis
            </span>
            <span className="text-tech-sm text-muted-foreground">
              Materials, colour, construction, detected attributes and full AI
              result.
            </span>
          </span>
          <span className="flex items-center gap-space-xs text-label-md text-muted-foreground [&_svg]:size-5 [&_svg]:transition group-open:[&_svg]:rotate-180">
            Open
            <ChevronDown aria-hidden />
          </span>
        </summary>
        <div className="border-t border-border p-space-lg">
          <div className="grid gap-gutter md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Material", "Waxed cotton shell, corduroy collar"],
              ["Colour", "Olive green, dark brown collar"],
              ["Construction", "Zip and storm flap, snap pockets"],
              ["Detected role", "Cold-weather outerwear anchor"],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col gap-space-xs">
                <span className="text-tech-sm text-muted-foreground">
                  {label}
                </span>
                <span className="text-body-md">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-space-lg rounded-lg bg-background p-space-md">
            <span className="text-tech-sm text-muted-foreground">
              Full AI analysis result
            </span>
            <p className="mt-space-sm text-body-md text-muted-foreground">
              Detected as a waxed field jacket with high compatibility across
              British Heritage, wet-weather casual and smart-casual autumn
              outfits. Strong outerwear utility, medium formality, high seasonal
              concentration and above-average wardrobe dependency.
            </p>
          </div>
        </div>
      </details>
    </Container>
  );
}

export function GarmentLab() {
  return (
    <>
      <Hero />
      <IdentityMatch />
      <WardrobeNetwork />
      <ImpactAndSeason />
      <CollectionsAndOutfits />
      <FutureEvolution />
      <TechnicalAnalysis />
    </>
  );
}









