"use client";

import { ArrowRight, Bookmark, Brain, ChevronDown, Eye, FolderOpen, Link2, Shirt, Tag, Thermometer } from "lucide-react";
import { useState } from "react";

import { Button, buttonStyles } from "@/shared/components/koyun/button";
import { Card, GarmentCard, ImageBadge } from "@/shared/components/koyun/card";
import { Container, Eyebrow, Section } from "@/shared/components/koyun/layout";
import { cn } from "@/shared/lib/utils";

// Round 7 of the garment detail lab: the Stitch "living profile" reproduced section by
// section, with our pieces and tokens wherever they exist. Elements we do not have yet are
// written out inline here, marked "MISSING PIECE", so we can decide on each one; none of
// them is a shared piece. Stitch colours translated with doc/DESIGN.md (their primary is our
// primary-deep, their primary-container our primary); 12px radii become our 8px.
// Sample data only, Stitch copy kept as it came.

const photo = (key: string) => `https://lh3.googleusercontent.com/aida-public/${key}`;

const coat = photo(
  "AB6AXuAcSiM0rnkltQ_6AU2UYHkHSOf-cjvF47Sjny4tGkIKGMxSCRAbGmams2ldEomSWPOGjCDPA266rwfSMTrh2lz3Lhoc7O15gMPd3JIVuetFqBL_2BnU547yZokGYPeC_Uphu-eIeFdjojDXxhW6WQsnhs6QcKFSQRa4ynrCj8v0WTZmnqdFsJB8boS6uRCoNEXt0wA9PFUb-lgKJc6OgpBAXeKULVZk7KTl30Ert5k",
);

// Thumbnails under the portrait (not in this Stitch export; the first one had them).
const portraits = [
  { label: "Front", src: coat },
  {
    label: "Hanger",
    src: photo(
      "AB6AXuCFalPlhh4kprs4eOrFI1NtRd0GVeqextKWyeQj1wvXVJyeiPmWkQyW1XMz7p8iTjBL-imcCRyNfk0X_AMspiixnxRmge86LJycfjokuAalhTdUInlp1ipz4wF-8bodJo9q_lcMqbKjcG9RlI4Jd3yNndRIcsfRYxahCA0xRFdwx_gtGfHmrWi6FFEbdJ54J7-fTCZ54KhsGsWRsywxgW17Z9IuIRbFcQ_bMpWHSUc",
    ),
  },
  {
    label: "Weave",
    src: photo(
      "AB6AXuAPy_v46OHiJjR8R3dSxdbY18yHU2lsuDd-Pz7rUGo75vS4oZ3QB41dppdI_2stkwUVomo1jFbfkFzyLPjXUaHrhCjZcRXEtNCmUmCdYnD6rJ29qb1MnKOzTM-qCszQ5fbHxbKt6N7OFje0eU4Jjh0EVQnZHa_h3JuLo_I59IyZTJvOyN_TjprBZzhmRwrCvUREOgH2kOTA3spQT3zlOFByjIN6lN4E8NjiNkXLEME",
    ),
  },
  {
    label: "Button",
    src: photo(
      "AB6AXuB1NZpLOJ4kYN61GjpSxO0wyPPtgFMpNEBCMsv2-rsesz9GtuDkmJZ83Ql-SJ4DyQODCdA-s_dZ_k50lgteCaGhzMogn_fGEp5LGyScXYh_JH8wbPhz36xcFaay2ow5T2jeE05dswWwdBSEqP_dFkCQhdBlbj5B5QCEYea_GiTm6MaeG4tBwoj4-zC3Eynt9AVG-bhXTiE0rd4Sl7jSUQyYyq-dIQT-In_AMpReq9o",
    ),
  },
];

const vitals = [
  { value: "18", label: "Recorded wears", detail: "€34 / wear cadence" },
  { value: "07", label: "Ensembles formed", detail: "3 formal · 4 studio" },
  { value: "03", label: "Core capsules", detail: "Primary keystone" },
  { value: "04", label: "Companions", detail: "92% cohesion rate" },
];

const ensembles = [
  {
    badge: "Worn 8 times · 96% synergy",
    kind: "Formal executive",
    season: "Autumn / Winter",
    title: "Client Architecture & Formal Meeting",
    description: "Paired with tailored charcoal flannel trousers, Sea Island cotton poplin, and polished calfskin oxfords.",
    pieces: "5 pieces synchronized",
    image: photo(
      "AB6AXuDCRr47ZUEDY2Q4AOPBP9OLIEF_Nh8OVmWyO9irRRloZsBcXw1Ym2WDeu7D-5HUTTg9VFHo_LBeqRaZU4Gapzl_9xagQ68vetG_ZZt4h95AhCm34Jwd3MqNVNkf1nPowSCWXO1v4NqA_o8Ul14I3oiDs9zIFC0JRoUk2xDn8GseqGpLACl1imiaVJest_ovu8LaWB_-ZJXE5yYc2i3_kmQgXlw4QmCD7IQKw7pFbrY",
    ),
  },
  {
    badge: "Worn 6 times · Wet cold",
    kind: "Studio transit",
    season: "Low 6°C · Overcast",
    title: "Rainy Studio Commute",
    description: "Loro Piana camel layered over an undyed ecru fisherman knit, olive army chinos, and storm-welted country boots.",
    pieces: "4 pieces synchronized",
    image: photo(
      "AB6AXuB9Ld-dil2GW8mFCdQsJydx6McEXnJjJ_3K90AUpQgzOj90Sz4ba2AiD7ZDWj56I15kKl0a_2TqpcRXKfEYuEOpB-rtawZnNd4-upoe6H2oGzybif4cs-WL7TazXq5AlxBkj8i8eDAoR0-JT7hhhL2dGBs9omy8QnQUTQDzvRIEzNLEh_hNsBXTO0L5AbW61bjAHj0pUxkU4qNlcCHVWJrr4Ez2vU0VQKOaxfuQs3M",
    ),
  },
  {
    badge: "Worn 4 times · Leisure",
    kind: "Weekend cultural",
    season: "Crisp sunny 11°C",
    title: "Sunday Gallery Walk",
    description: "Coat worn open over a crisp Oxford button-down, high-waisted wool trousers, and soft calfskin loafers.",
    pieces: "4 pieces synchronized",
    image: photo(
      "AB6AXuDqi7UMwTNvoJpNFz_7pwyhA9uyflDq4bKdFwUfgPTr1jJTyITQG3wGWX57ZnIDhZndgk49XJbmlhfdriYOEoLDgXLvPA3Oe2Kmnk4duSrNqVqGRqniIgJoqJYipyobtJ-aunWn6uFBQg6IxmwE4qfXs7by1xWO5el9je1ZE4n64iLM3KzQ4L8UUzBXqM3BTLyzFNnRH6-aXYmVhByiKMklQLMFbn-LxagP-8mDDw4",
    ),
  },
];

const companions = [
  {
    outings: "14 shared outings",
    role: "Thermal foundation",
    title: "Heavy Ribbed Cashmere Knit",
    brand: "The Row · Ivory Heather",
    quote: "The undisputed thermal partner. Collar profile matches the lapel notch cleanly.",
    image: photo(
      "AB6AXuBjrjXm9AG_Pzy5tZ1Tw8p9ZtOkvUt7fMa2YDbQCCUY79oBl0vrC-iLVUXYLU-Fxboa1rlfi4FFp2Wm_8dUKM92FrmOH-FBjWdYnhhiOZe5L7c6Q0zOiv7u2paUboKfRpD9dbaDS_IolkNT-nMc23Z6yi_kqzu7b0L2JFJ5CZSWxBprtn3DCe6k6et992Dc6yQypnvYGT9jq6k2uYkRGtoFI78zswjODHZPXIWWiiQ",
    ),
  },
  {
    outings: "11 shared outings",
    role: "Lower architecture",
    title: "Twisted Volume Chino",
    brand: "Lemaire · Olive Moss",
    quote: "Balances tailored cashmere drape with utilitarian volume and earthy grounding.",
    image: photo(
      "AB6AXuBUrZFHVVPv7bTVpb5zHB7sAOeBXtoA5cqM3ehFymYq7Zi9f7-j34WZEKYFcau_3ey_gCW_YnC5mLfZCD7EfIrWBXF4TJi7ul3Y1DRscGXyiT9iQXJSJea3OjTyI67UyfWNbv4sX1zypPgXM_B3mh8XkqMSeSi0VoiV-SPSmm1gtEM0AhOzbIjLllG7Yih3gplK0eB-ifrGROWbnovjOpvjMgivN7RDWZF3HMS87Yg",
    ),
  },
  {
    outings: "9 shared outings",
    role: "Footwear anchor",
    title: "Cordovan Blucher 990",
    brand: "Alden · Deep Color 8",
    quote: "Grounds the vicuña coat tone in dark, reflective cordovan luster without being stark.",
    image: photo(
      "AB6AXuBOzdRvVpeTqg8Z0VZWJeO3Yt6dT2ZrSiJM6wrH11HYaRClIXcaKZdZos4SZLMpP3M-9ffr1-GNt-D66GpIjeO_Q4SqMX3_AKZUjACCbIRJbQpbgRW4v6cyRu8aP7I29ko0l5o5CWNx6bNm09Bf4tM8WzGhySROz-mswd7Ot0SZj2Eo7Dk5OvQiJPxPvb-3tU-69PulbIT4qOj3JjCvCMmF1KGXmedmsMSn175iUDw",
    ),
  },
  {
    outings: "5 shared outings",
    role: "Mid-layer insulator",
    title: "Boiled Wool Cardigan",
    brand: "Margaret Howell · Dark Navy",
    quote: "Zero bulk underneath the armholes while adding naval-grade wind resistance.",
    image: photo(
      "AB6AXuC4SYQcaufG5xCF1HT0lDm1KJUN9EQlkRnhmXgRTtAUrD83jEfrWMRb-q7GWXPrNUA0RL-mSu3fYVtrQKCyd_v5t2D-kk-o_eoOnu9iGFIWWFh4gs0pKtv06fPAweuwk8oKOL0OcqdNcYLfat3c4c-b7K7mLhMol5z4ZhLzkHMXS_ReGt73AUIA_98VnMEJL8gBzMCO5xJiZbPYl3oQCMwP5OOc0IWeACO16bsRg6A",
    ),
  },
];

const capsules = [
  {
    tone: "green",
    number: "Capsule 01",
    count: "12 items",
    title: "Quiet Architecture",
    description:
      "Structured tailoring and uncompromised silhouettes for decisive days. Monochromatic underpinnings framed by heavy wool envelopes.",
    role: "Role: Primary silhouette setter",
  },
  {
    tone: "dark",
    number: "Capsule 02",
    count: "18 items",
    title: "Northern Autumn",
    description:
      "Rich camel, deep loden greens, and dense brushed wools. Designed for low angle sunlight, moisture resistance, and brisk winds.",
    role: "Role: Thermal anchor",
  },
  {
    tone: "light",
    number: "Capsule 03",
    count: "7 items",
    title: "The Essential Seven",
    description:
      "Curated cornerstone pieces capable of resolving 80% of cool-climate scenarios without introducing novel additions.",
    role: "Role: Definitive outerwear",
  },
] as const;

const capsuleTones = {
  green: "bg-linear-to-tr from-primary-deep via-primary to-surface-tint text-primary-foreground",
  dark: "bg-linear-to-tr from-tertiary via-tertiary-container to-muted-foreground text-primary-foreground",
  light: "bg-surface-container-highest text-foreground",
} as const;

const memories = [
  {
    title: "Acquisition & inception",
    when: "14 Nov 2022 · Milan",
    text: "First worn on a damp November morning following fitting at the Brera showroom. The coat immediately settled over a navy turtleneck. Unmistakable balance between substantial drop and weightless movement.",
    italic: false,
  },
  {
    title: "Curator reflection · Mid-season",
    when: "08 Jan 2024 · Zurich",
    text: "“The drape has softened noticeably along the sleeve break without losing the razor-clean shoulder pitch. In wet snow transit, the double-faced weave repels moisture effortlessly before needing a gentle steam.”",
    italic: true,
  },
  {
    title: "Tailoring intervention",
    when: "22 Feb 2023 · London",
    text: "Sleeve hem lengthened by 1.2 cm at Sartoria Cenci. Horn buttons hand-shanked with waxed linen thread to allow thicker knit cuffs underneath.",
    italic: false,
  },
];

const specs = [
  { label: "Fiber composition", value: "92% Mongolian Cashmere, 8% Vicuña", note: "Grade A dual-source underfleece, unbleached" },
  { label: "Weave & mass", value: "480 GSM · Double-Faced Splitable", note: "Hand-split invisible internal seams" },
  { label: "Mill origin & serial", value: "Ing. Loro Piana & C. (Quarona)", note: "Bolt Batch #884-FLR-2022" },
  { label: "Preservation cycle", value: "Cedar aeration · Annual steam only", note: "Zero chemical solvent exposure" },
];

const measures = [
  ["Back length (center collar)", "112.5 cm", "Calibrated for mid-calf drop", "Pristine (no sag)"],
  ["Shoulder span", "47.2 cm", "Accommodates 40R structured jacket", "Intact structure"],
  ["Sleeve length (inseam)", "44.8 cm", "+1.2 cm tailoring applied", "Reinforced cuffs"],
];

const months = ["SEP", "OCT", "NOV", "DEC", "JAN", "FEB"];

/** Lab marker for an element we have no piece for yet. */
function Missing({ name }: { name: string }) {
  return <span className="text-tech-sm text-destructive">MISSING PIECE · {name}</span>;
}

function Ribbon() {
  return (
    <div className="bg-surface-container-low">
      <Container className="flex flex-wrap items-center justify-between gap-space-md py-space-sm">
        <div className="flex items-center gap-space-sm text-label-sm text-muted-foreground">
          <a href="#" className="hover:text-primary">
            Archive
          </a>
          <span>/</span>
          <a href="#" className="hover:text-primary">
            Outerwear Dossiers
          </a>
          <span>/</span>
          <span className="text-tech-sm text-primary-deep">KYN-OTW-028</span>
        </div>
        <div className="flex items-center gap-space-md">
          <span className="inline-flex items-center gap-space-xs rounded-full bg-background px-space-sm py-space-xs text-tech-sm text-primary-deep shadow-elevated">
            <span className="size-1.5 animate-pulse rounded-full bg-surface-tint" />
            Active in-season anchor
          </span>
          <span className="text-tech-sm text-muted-foreground">Last worn 4 days ago · Zurich</span>
          <Missing name="status pill" />
        </div>
      </Container>
    </div>
  );
}

function Hero() {
  const [active, setActive] = useState(0);
  const current = portraits[active] ?? { label: "Front", src: coat };

  return (
    <Container className="flex flex-col gap-space-lg pb-space-xl pt-space-lg">
      <div className="flex max-w-4xl flex-col gap-space-xs">
        <Eyebrow>Ecosystem dossier · Specimen 028</Eyebrow>
        <h1 className="text-headline-xl">
          “The coat you reach for when the temperature dips below 12°C and presence is non-negotiable.”
        </h1>
        <p className="text-headline-sm italic text-muted-foreground">
          The Anchor of Cold-Weather Formality &amp; Decisive Silhouettes
        </p>
      </div>

      <div className="grid items-start gap-space-xl lg:grid-cols-12">
        {/* Left: portrait */}
        <div className="flex flex-col gap-space-md lg:col-span-5">
          <div className="group relative aspect-3/4 overflow-hidden rounded-lg bg-surface-container-high shadow-elevated">
            <img
              className="size-full object-cover transition duration-700 group-hover:scale-105"
              src={current.src}
              alt={`Double-faced camel cashmere overcoat, ${current.label.toLowerCase()}`}
            />
            <ImageBadge>Vault rotation 01 · 94% in-season resonance</ImageBadge>
            <button
              type="button"
              title="Quick favorite"
              className="absolute right-space-sm top-space-sm flex size-8 items-center justify-center rounded-full border border-border bg-background/85 text-primary-deep backdrop-blur-lg transition hover:scale-110 [&_svg]:size-4"
            >
              <Bookmark aria-hidden />
            </button>
            {/* MISSING PIECE: caption over a photo (dark scrim at the bottom). */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-inverse-surface/60 via-inverse-surface/20 to-transparent p-space-md text-primary-foreground">
              <div className="flex flex-col">
                <span className="text-tech-sm opacity-80">A.P.C. Atelier × Loro Piana Cloth</span>
                <span className="text-headline-sm">Camel Cashmere Overcoat</span>
              </div>
              <span className="rounded-sm bg-background/20 px-space-xs text-tech-sm backdrop-blur-sm">Spec v2.4</span>
            </div>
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
                  "relative aspect-3/4 overflow-hidden rounded-lg border bg-surface-container transition",
                  index === active ? "border-primary" : "border-border opacity-70 hover:opacity-100",
                )}
              >
                <img className="size-full object-cover" src={item.src} alt="" />
                <ImageBadge corner="bottom-left">{item.label}</ImageBadge>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-space-xs">
            <Button className="flex-1 [&_svg]:size-4">
              <Shirt aria-hidden />
              Log outfit today
            </Button>
            <Button variant="secondary" className="[&_svg]:size-4">
              <Link2 aria-hidden />
              Pair with companion
            </Button>
            <Button variant="secondary" title="Manage tags" className="px-space-sm [&_svg]:size-4">
              <Tag aria-hidden />
              <span className="sr-only">Manage tags</span>
            </Button>
          </div>
          <Missing name="caption over photo, round icon button on photo" />
        </div>

        {/* Right: living profile */}
        <div className="flex flex-col gap-space-lg lg:col-span-7">
          <div className="flex flex-col gap-space-sm">
            <span className="text-tech-sm text-muted-foreground">
              A.P.C. Atelier · Milan Acquisition · Autumn/Winter 2022
            </span>
            <h2 className="text-headline-lg">Double-Faced Cashmere Overcoat</h2>
            <p className="max-w-2xl text-body-lg text-muted-foreground">
              Ranks among your <strong className="font-medium text-foreground">top 10% most worn outerwear</strong>.
              Rather than a solitary statement, this piece acts as the gravitational center for your tailoring
              repertoire, anchoring both the <em className="text-headline-sm text-primary-deep">Quiet Architecture</em>{" "}
              and <em className="text-headline-sm text-primary-deep">Northern Autumn</em> collections with effortless
              thermal authority.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-space-md rounded-lg bg-surface-container-low p-space-md md:grid-cols-4">
            {vitals.map((item) => (
              <li key={item.label} className="flex flex-col">
                <span className="text-headline-lg text-primary-deep">{item.value}</span>
                <span className="text-label-sm uppercase text-muted-foreground">{item.label}</span>
                <span className="mt-space-xs text-tech-sm text-muted-foreground">{item.detail}</span>
              </li>
            ))}
          </ul>

          {/* MISSING PIECE: range meter. */}
          <div className="flex flex-col gap-space-xs rounded-lg bg-surface-container p-space-md">
            <div className="flex items-center justify-between gap-space-md">
              <span className="flex items-center gap-space-xs text-label-md uppercase [&_svg]:size-5 [&_svg]:text-surface-tint">
                <Thermometer aria-hidden />
                Atmospheric comfort envelope
              </span>
              <span className="text-tech-sm text-primary-deep">Optimal: 4°C – 13°C</span>
            </div>
            <div className="relative mt-space-xs h-3 overflow-hidden rounded-full bg-surface-container-highest">
              <div className="absolute inset-y-0 left-1/5 right-1/3 rounded-full bg-linear-to-r from-surface-tint via-primary to-primary-deep" />
              <div className="absolute inset-y-0 left-2/5 w-1 bg-background" />
            </div>
            <div className="flex items-center justify-between gap-space-md pt-space-xs text-tech-sm text-muted-foreground">
              <span>Sub-zero (requires heavy thermal)</span>
              <span className="text-primary-deep">Overcast, crisp mornings, light mist</span>
              <span>&gt;16°C (dormant)</span>
            </div>
            <Missing name="range meter" />
          </div>

          <div className="flex items-start gap-space-md pt-space-xs">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-primary-deep [&_svg]:size-5">
              <Brain aria-hidden />
            </span>
            <div className="flex flex-col">
              <span className="text-label-md uppercase">Behavioral gravitation</span>
              <p className="text-body-md text-muted-foreground">
                When this coat is selected, outfit creation latency drops by{" "}
                <strong className="font-medium text-foreground">68%</strong>. It naturally dictates dark neutrals below
                the knee and warm textured wools above.
              </p>
              <Missing name="insight with round icon" />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

function BandTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="flex flex-col">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-headline-lg">{title}</h2>
      <p className="text-body-md text-muted-foreground">{description}</p>
    </div>
  );
}

function Ensembles() {
  return (
    <Section tone="muted">
      <div className="flex flex-col gap-space-lg">
        <div className="flex flex-col justify-between gap-space-sm md:flex-row md:items-end">
          <BandTitle
            eyebrow="Curated symmetry"
            title="The Core Ensembles"
            description="Archived configurations where this coat serves as the structural foundation."
          />
          <a href="#" className={buttonStyles("link", "[&_svg]:size-4")}>
            Assemble new ensemble with this coat
            <ArrowRight aria-hidden />
          </a>
        </div>
        <div className="grid gap-space-lg md:grid-cols-3">
          {ensembles.map((item) => (
            <GarmentCard
              key={item.title}
              imageSrc={item.image}
              imageAlt={item.title}
              badge={item.badge}
              cornerBadge={<Eye aria-hidden className="size-3" />}
              meta={`${item.kind} · ${item.season}`}
              title={item.title}
              description={item.description}
              footer={`${item.pieces} · Inspect grid →`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

function Companions() {
  return (
    <Section>
      <div className="flex flex-col gap-space-lg">
        <div className="flex flex-col justify-between gap-space-sm md:flex-row md:items-end">
          <div className="max-w-2xl">
            <BandTitle
              eyebrow="Relational matrix"
              title="Frequent Wardrobe Companions"
              description="Garments with the highest relational pull. When this coat is retrieved from the vault, these items appear with statistical regularity."
            />
          </div>
          <span className="flex items-center gap-space-xs text-tech-sm text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            Shared outings recorded across 2 seasons
          </span>
        </div>
        <div className="grid gap-space-md md:grid-cols-2 lg:grid-cols-4">
          {companions.map((item) => (
            <Card key={item.title} tone="muted" className="justify-between p-space-md">
              <div className="flex flex-col">
                <div className="relative mb-space-sm aspect-square overflow-hidden rounded-lg bg-surface-container-highest">
                  <img className="size-full object-cover" src={item.image} alt={item.title} />
                  <ImageBadge tone="primary">{item.outings}</ImageBadge>
                </div>
                <span className="text-tech-sm text-muted-foreground">{item.role}</span>
                <h3 className="text-headline-sm">{item.title}</h3>
                <span className="text-label-sm text-muted-foreground">{item.brand}</span>
              </div>
              <p className="rounded-sm bg-surface-container-lowest p-space-xs text-body-sm italic text-muted-foreground">
                “{item.quote}”
              </p>
            </Card>
          ))}
        </div>
        <Missing name="companion card with square photo and quote (built from Card)" />
      </div>
    </Section>
  );
}

function Capsules() {
  return (
    <Section tone="muted">
      <div className="flex flex-col gap-space-lg">
        <BandTitle
          eyebrow="Capsule taxonomy"
          title="Belongs to 3 Curated Collections"
          description="Curatorial groupings where this piece dictates the seasonal thematic direction."
        />
        <div className="grid gap-space-lg lg:grid-cols-3">
          {capsules.map((item) => (
            <article
              key={item.title}
              className={`flex min-h-72 flex-col justify-between rounded-lg p-space-lg shadow-elevated ${capsuleTones[item.tone]}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-tech-sm opacity-70">{item.number}</span>
                <span className="rounded-sm bg-background/20 px-space-xs text-tech-sm">{item.count}</span>
              </div>
              <div className="my-space-md flex flex-col gap-space-xs">
                <h3 className="text-headline-md text-inherit">{item.title}</h3>
                <p className="text-body-md opacity-80">{item.description}</p>
              </div>
              <div className="flex items-center justify-between pt-space-sm">
                <span className="text-tech-sm opacity-70">{item.role}</span>
                <a href="#" className="text-label-md underline underline-offset-3">
                  Explore capsule →
                </a>
              </div>
            </article>
          ))}
        </div>
        <Missing name="green and dark collection cards (Card tone primary / dark)" />
      </div>
    </Section>
  );
}

function Memory() {
  return (
    <Section>
      <div className="grid gap-space-xl lg:grid-cols-12">
        <div className="flex flex-col gap-space-md lg:col-span-7">
          <div className="flex flex-col">
            <Eyebrow>Provenance &amp; human memory</Eyebrow>
            <h2 className="text-headline-lg">The Wear Memory</h2>
          </div>
          {memories.map((item) => (
            <Card key={item.title} tone="muted" className="gap-space-xs p-space-md">
              <div className="flex items-center justify-between gap-space-md">
                <span className="text-tech-sm text-primary-deep">{item.title}</span>
                <span className="text-tech-sm text-muted-foreground">{item.when}</span>
              </div>
              <p className={item.italic ? "text-body-md italic" : "text-body-md"}>{item.text}</p>
            </Card>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-lg bg-surface-container p-space-lg lg:col-span-5">
          <div className="flex flex-col">
            <Eyebrow>Annual cycle</Eyebrow>
            <h3 className="mt-space-xs text-headline-sm">Seasonal Wear Velocity</h3>
            <p className="mt-space-xs text-body-sm text-muted-foreground">
              Concentrated rotation between October and March. Currently entering its historical peak wear window.
            </p>
            {/* MISSING PIECE: wear chart. */}
            <svg viewBox="0 0 320 120" className="mt-space-lg h-36 w-full overflow-visible text-primary-deep" aria-hidden>
              <line x1="0" x2="320" y1="100" y2="100" className="stroke-border" strokeWidth="1" />
              <line x1="0" x2="320" y1="60" y2="60" className="stroke-border" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" x2="320" y1="20" y2="20" className="stroke-border" strokeWidth="1" strokeDasharray="2 2" />
              {months.map((month, index) => (
                <text
                  key={month}
                  x={15 + index * 50}
                  y="115"
                  fontSize="9"
                  className={index >= 2 && index <= 4 ? "fill-primary-deep font-mono" : "fill-muted-foreground font-mono"}
                >
                  {month}
                </text>
              ))}
              <path
                d="M 25 95 C 55 90, 80 50, 125 32 C 175 12, 220 20, 275 60 C 295 78, 310 92, 315 95 L 315 100 L 25 100 Z"
                className="fill-primary opacity-15"
              />
              <path
                d="M 25 95 C 55 90, 80 50, 125 32 C 175 12, 220 20, 275 60 C 295 78, 310 92, 315 95"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <circle cx="175" cy="18" r="4" className="fill-primary-deep" />
              <text x="175" y="10" fontSize="9" textAnchor="middle" className="fill-primary-deep font-mono">
                Peak (6 wears/mo)
              </text>
            </svg>
            <Missing name="wear chart" />
          </div>
          <div className="mt-space-md flex items-center justify-between border-t border-border pt-space-md text-tech-sm text-muted-foreground">
            <span>
              Cost per wear (CPW): <strong className="font-medium text-primary-deep">€77.20</strong>
            </span>
            <span>
              Projected lifetime: <strong className="font-medium text-primary-deep">15+ yrs</strong>
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Specs() {
  return (
    <Container className="pb-space-xl">
      <details className="group overflow-hidden rounded-lg bg-surface-container-low">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-space-md px-space-lg py-space-md transition hover:bg-surface-container">
          <span className="flex items-center gap-space-sm [&_svg]:size-5 [&_svg]:text-primary-deep">
            <FolderOpen aria-hidden />
            <span className="flex flex-col">
              <span className="text-headline-sm">Technical Textile &amp; Provenance Ledger</span>
              <span className="text-tech-sm text-muted-foreground">
                Mill certification, weave density, yarn count &amp; preservation protocol (secondary reference)
              </span>
            </span>
          </span>
          <span className="flex items-center gap-space-xs text-label-md text-muted-foreground [&_svg]:size-5 [&_svg]:transition group-open:[&_svg]:rotate-180">
            Toggle specs
            <ChevronDown aria-hidden />
          </span>
        </summary>
        <div className="border-t border-border px-space-lg pb-space-lg pt-space-xs">
          <div className="grid gap-space-lg pt-space-md md:grid-cols-2 lg:grid-cols-4">
            {specs.map((item) => (
              <div key={item.label} className="flex flex-col gap-space-xs">
                <span className="text-tech-sm text-muted-foreground">{item.label}</span>
                <p className="text-body-md font-medium">{item.value}</p>
                <p className="text-tech-sm text-muted-foreground">{item.note}</p>
              </div>
            ))}
          </div>
          {/* MISSING PIECE: data table. */}
          <div className="mt-space-lg overflow-x-auto">
            <table className="w-full text-left text-tech-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-space-sm pr-space-md">Parameter</th>
                  <th className="px-space-md py-space-sm">Recorded measure</th>
                  <th className="px-space-md py-space-sm">Tolerances</th>
                  <th className="py-space-sm pl-space-md">Condition rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {measures.map(([parameter, measure, tolerance, condition]) => (
                  <tr key={parameter}>
                    <td className="py-space-sm pr-space-md font-medium">{parameter}</td>
                    <td className="px-space-md py-space-sm">{measure}</td>
                    <td className="px-space-md py-space-sm">{tolerance}</td>
                    <td className="py-space-sm pl-space-md text-primary-deep">{condition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Missing name="data table, accordion" />
          </div>
        </div>
      </details>
    </Container>
  );
}

export function GarmentLab() {
  return (
    <>
      <Ribbon />
      <Hero />
      <Ensembles />
      <Companions />
      <Capsules />
      <Memory />
      <Specs />
    </>
  );
}
