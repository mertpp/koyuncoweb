import type { ReactNode } from "react";

import { Button, buttonStyles } from "@/shared/components/koyun/button";
import { Card, ColorDots, GarmentCard, ImageBadge, SpecRow } from "@/shared/components/koyun/card";
import { Container, Eyebrow, Section, SectionHeader } from "@/shared/components/koyun/layout";

// Round 6 of the garment detail lab: the Stitch "living profile" translated to our pieces.
// A statement first, then the garment with its vital signs, and bands that alternate
// (Section default / muted): core outfits, companions, collections, wear memory, and the
// specs collapsed at the end. Only pieces already in /design plus tokens; no green card.
// Sample data only: none of the relationships or insights have an endpoint yet.

const photo = (key: string) => `https://lh3.googleusercontent.com/aida-public/${key}`;

// Stitch sample photos.
const coat = photo(
  "AB6AXuAcSiM0rnkltQ_6AU2UYHkHSOf-cjvF47Sjny4tGkIKGMxSCRAbGmams2ldEomSWPOGjCDPA266rwfSMTrh2lz3Lhoc7O15gMPd3JIVuetFqBL_2BnU547yZokGYPeC_Uphu-eIeFdjojDXxhW6WQsnhs6QcKFSQRa4ynrCj8v0WTZmnqdFsJB8boS6uRCoNEXt0wA9PFUb-lgKJc6OgpBAXeKULVZk7KTl30Ert5k",
);

const garment = {
  title: "Double-Faced Cashmere Overcoat",
  brand: "A.P.C.",
  category: "Outerwear",
  // Real fields (GarmentRead), sample values.
  size: "L",
  condition: "Very good",
  added: "Nov 14, 2022",
  colors: [{ name: "Camel", hex: "#c19a6b" }],
  materials: ["Cashmere", "Silk"],
  notes: "Rest a day between wears. Steam, never iron.",
};

// No endpoint yet: everything below is sample.
const vitals = [
  { value: "18", label: "Times worn", detail: "Top 10% of your outerwear" },
  { value: "7", label: "Outfits", detail: "3 formal · 4 casual" },
  { value: "3", label: "Collections", detail: "A central piece in two" },
  { value: "4", label: "Companions", detail: "Worn together often" },
];

const outfits = [
  {
    title: "Client meeting",
    kind: "Formal",
    worn: "Worn 8 times",
    description: "With charcoal flannel trousers, a poplin shirt and black oxfords.",
    pieces: "5 pieces",
    image: photo(
      "AB6AXuDCRr47ZUEDY2Q4AOPBP9OLIEF_Nh8OVmWyO9irRRloZsBcXw1Ym2WDeu7D-5HUTTg9VFHo_LBeqRaZU4Gapzl_9xagQ68vetG_ZZt4h95AhCm34Jwd3MqNVNkf1nPowSCWXO1v4NqA_o8Ul14I3oiDs9zIFC0JRoUk2xDn8GseqGpLACl1imiaVJest_ovu8LaWB_-ZJXE5yYc2i3_kmQgXlw4QmCD7IQKw7pFbrY",
    ),
  },
  {
    title: "Rainy commute",
    kind: "Everyday",
    worn: "Worn 6 times",
    description: "Over an ecru fisherman knit, olive chinos and country boots.",
    pieces: "4 pieces",
    image: photo(
      "AB6AXuB9Ld-dil2GW8mFCdQsJydx6McEXnJjJ_3K90AUpQgzOj90Sz4ba2AiD7ZDWj56I15kKl0a_2TqpcRXKfEYuEOpB-rtawZnNd4-upoe6H2oGzybif4cs-WL7TazXq5AlxBkj8i8eDAoR0-JT7hhhL2dGBs9omy8QnQUTQDzvRIEzNLEh_hNsBXTO0L5AbW61bjAHj0pUxkU4qNlcCHVWJrr4Ez2vU0VQKOaxfuQs3M",
    ),
  },
  {
    title: "Sunday gallery walk",
    kind: "Weekend",
    worn: "Worn 4 times",
    description: "Open over an oxford shirt, wool trousers and loafers.",
    pieces: "4 pieces",
    image: photo(
      "AB6AXuDqi7UMwTNvoJpNFz_7pwyhA9uyflDq4bKdFwUfgPTr1jJTyITQG3wGWX57ZnIDhZndgk49XJbmlhfdriYOEoLDgXLvPA3Oe2Kmnk4duSrNqVqGRqniIgJoqJYipyobtJ-aunWn6uFBQg6IxmwE4qfXs7by1xWO5el9je1ZE4n64iLM3KzQ4L8UUzBXqM3BTLyzFNnRH6-aXYmVhByiKMklQLMFbn-LxagP-8mDDw4",
    ),
  },
];

const companions = [
  {
    title: "Ribbed Cashmere Knit",
    brand: "The Row",
    together: "14 together",
    line: "Its usual partner in the cold.",
    image: photo(
      "AB6AXuBjrjXm9AG_Pzy5tZ1Tw8p9ZtOkvUt7fMa2YDbQCCUY79oBl0vrC-iLVUXYLU-Fxboa1rlfi4FFp2Wm_8dUKM92FrmOH-FBjWdYnhhiOZe5L7c6Q0zOiv7u2paUboKfRpD9dbaDS_IolkNT-nMc23Z6yi_kqzu7b0L2JFJ5CZSWxBprtn3DCe6k6et992Dc6yQypnvYGT9jq6k2uYkRGtoFI78zswjODHZPXIWWiiQ",
    ),
  },
  {
    title: "Twisted Volume Chino",
    brand: "Lemaire",
    together: "11 together",
    line: "Relaxes the coat for the weekend.",
    image: photo(
      "AB6AXuBUrZFHVVPv7bTVpb5zHB7sAOeBXtoA5cqM3ehFymYq7Zi9f7-j34WZEKYFcau_3ey_gCW_YnC5mLfZCD7EfIrWBXF4TJi7ul3Y1DRscGXyiT9iQXJSJea3OjTyI67UyfWNbv4sX1zypPgXM_B3mh8XkqMSeSi0VoiV-SPSmm1gtEM0AhOzbIjLllG7Yih3gplK0eB-ifrGROWbnovjOpvjMgivN7RDWZF3HMS87Yg",
    ),
  },
  {
    title: "Cordovan Blucher 990",
    brand: "Alden",
    together: "9 together",
    line: "Grounds the camel in dark leather.",
    image: photo(
      "AB6AXuBOzdRvVpeTqg8Z0VZWJeO3Yt6dT2ZrSiJM6wrH11HYaRClIXcaKZdZos4SZLMpP3M-9ffr1-GNt-D66GpIjeO_Q4SqMX3_AKZUjACCbIRJbQpbgRW4v6cyRu8aP7I29ko0l5o5CWNx6bNm09Bf4tM8WzGhySROz-mswd7Ot0SZj2Eo7Dk5OvQiJPxPvb-3tU-69PulbIT4qOj3JjCvCMmF1KGXmedmsMSn175iUDw",
    ),
  },
  {
    title: "Boiled Wool Cardigan",
    brand: "Margaret Howell",
    together: "5 together",
    line: "Warmth underneath, no bulk.",
    image: photo(
      "AB6AXuC4SYQcaufG5xCF1HT0lDm1KJUN9EQlkRnhmXgRTtAUrD83jEfrWMRb-q7GWXPrNUA0RL-mSu3fYVtrQKCyd_v5t2D-kk-o_eoOnu9iGFIWWFh4gs0pKtv06fPAweuwk8oKOL0OcqdNcYLfat3c4c-b7K7mLhMol5z4ZhLzkHMXS_ReGt73AUIA_98VnMEJL8gBzMCO5xJiZbPYl3oQCMwP5OOc0IWeACO16bsRg6A",
    ),
  },
];

const collections = [
  {
    title: "Quiet Architecture",
    count: "12 pieces",
    description: "Structured tailoring for decisive days, framed by heavy wool.",
    role: "Sets the silhouette",
  },
  {
    title: "Northern Autumn",
    count: "18 pieces",
    description: "Camel, loden greens and brushed wools for low sun and wind.",
    role: "The warm anchor",
  },
  {
    title: "The Essential Seven",
    count: "7 pieces",
    description: "Cornerstone pieces that solve most cold days on their own.",
    role: "The outerwear",
  },
];

const memories = [
  {
    title: "First worn",
    when: "Nov 14, 2022 · Milan",
    text: "A damp November morning after the fitting. It settled straight over a navy turtleneck.",
  },
  {
    title: "Tailoring",
    when: "Feb 22, 2023 · London",
    text: "Sleeves lengthened by 1.2 cm so thicker knit cuffs fit underneath.",
  },
  {
    title: "A note to self",
    when: "Jan 08, 2024 · Zurich",
    text: "The drape has softened at the sleeve, the shoulder is still sharp.",
  },
];

function SampleTag() {
  return <span className="text-tech-sm text-muted-foreground">SAMPLE · NO ENDPOINT</span>;
}

/** Band title with the sample tag on the right. */
function BandHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <SectionHeader
      eyebrow={eyebrow}
      title={title}
      description={description}
      actions={<SampleTag />}
    />
  );
}

function Ribbon() {
  return (
    <div className="bg-surface-container-low">
      <Container className="flex flex-wrap items-center justify-between gap-space-md py-space-sm">
        <div className="flex items-center gap-space-sm text-label-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground">
            Wardrobe
          </a>
          <span>/</span>
          <a href="#" className="hover:text-foreground">
            {garment.category}
          </a>
          <span>/</span>
          <span className="text-foreground">{garment.title}</span>
        </div>
        <div className="flex items-center gap-space-sm">
          <Button variant="secondary">Edit details</Button>
          <Button variant="secondary" className="text-destructive">
            Delete
          </Button>
        </div>
      </Container>
    </div>
  );
}

function Hero() {
  return (
    <Container className="flex flex-col gap-space-xl py-space-xl">
      <div className="flex max-w-4xl flex-col gap-space-sm">
        <Eyebrow>The garment · last worn 4 days ago</Eyebrow>
        <h1 className="text-headline-xl">“The coat you reach for when it gets cold and you want to look put together.”</h1>
        <p className="text-headline-sm italic text-muted-foreground">The anchor of your cold-weather formality.</p>
        <SampleTag />
      </div>

      <div className="grid items-start gap-space-xl lg:grid-cols-12">
        <div className="flex flex-col gap-space-md lg:col-span-5">
          <div className="group relative aspect-3/4 overflow-hidden rounded-lg border border-border bg-surface-container">
            <img
              className="size-full object-cover transition duration-700 group-hover:scale-105"
              src={coat}
              alt={garment.title}
            />
            <ImageBadge>{garment.brand}</ImageBadge>
            <ImageBadge corner="top-right" tone="primary">
              In rotation
            </ImageBadge>
          </div>
          <div className="flex flex-wrap gap-space-sm">
            <Button className="flex-1">Log today&apos;s outfit</Button>
            <Button variant="secondary" className="flex-1">
              Pair with a companion
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-space-xl lg:col-span-7">
          <div className="flex flex-col gap-space-sm">
            <span className="text-tech-sm text-muted-foreground">
              {garment.brand} · {garment.category} · Bought in Milan, autumn 2022
            </span>
            <h2 className="text-headline-lg">{garment.title}</h2>
            <p className="max-w-2xl text-body-lg text-muted-foreground">
              Among your <span className="text-foreground">top 10% most worn outerwear</span>. It is the centre of
              your tailoring: it holds together <span className="italic text-foreground">Quiet Architecture</span>{" "}
              and <span className="italic text-foreground">Northern Autumn</span>.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-space-lg rounded-lg bg-surface-container-low p-space-lg md:grid-cols-4">
            {vitals.map((item) => (
              <li key={item.label} className="flex flex-col gap-space-xs">
                <span className="text-headline-lg">{item.value}</span>
                <span className="text-label-sm uppercase text-muted-foreground">{item.label}</span>
                <span className="text-tech-sm text-muted-foreground">{item.detail}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-space-xs">
            <Eyebrow>How it shapes your outfits</Eyebrow>
            <p className="max-w-2xl text-body-md text-muted-foreground">
              When you pick this coat, the rest comes quickly: dark neutrals below the knee, warm textured wool above.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-space-lg text-tech-sm text-muted-foreground">
            <span>Size {garment.size}</span>
            <span className="flex items-center gap-space-xs">
              <ColorDots colors={garment.colors} />
              {garment.colors.map((color) => color.name).join(", ")}
            </span>
            <span>{garment.materials.join(" · ")}</span>
          </div>
        </div>
      </div>
    </Container>
  );
}

function Outfits() {
  return (
    <Section tone="muted">
      <div className="flex flex-col gap-space-lg">
        <BandHeader
          eyebrow="Appears in 7 outfits"
          title="The core outfits"
          description="Where this coat is the foundation."
        />
        <div className="grid gap-gutter md:grid-cols-3">
          {outfits.map((outfit) => (
            <GarmentCard
              key={outfit.title}
              imageSrc={outfit.image}
              imageAlt={outfit.title}
              badge={outfit.worn}
              meta={outfit.kind}
              title={outfit.title}
              description={outfit.description}
              footer={outfit.pieces}
            />
          ))}
        </div>
        <a href="#" className={buttonStyles("link", "self-start")}>
          Build a new outfit with this coat →
        </a>
      </div>
    </Section>
  );
}

function Companions() {
  return (
    <Section>
      <div className="flex flex-col gap-space-lg">
        <BandHeader
          eyebrow="Its companions"
          title="Worn together most often"
          description="When this coat comes out, these come with it."
        />
        <div className="grid gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {companions.map((item) => (
            <GarmentCard
              key={item.title}
              imageSrc={item.image}
              imageAlt={item.title}
              badge={item.brand}
              status={item.together}
              title={item.title}
              description={item.line}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

function Collections() {
  return (
    <Section tone="muted">
      <div className="flex flex-col gap-space-lg">
        <BandHeader
          eyebrow="Part of 3 collections"
          title="Where it belongs"
          description="The groupings where this coat sets the direction."
        />
        <div className="grid gap-gutter lg:grid-cols-3">
          {collections.map((collection) => (
            <Card key={collection.title} className="justify-between">
              <div className="flex items-center justify-between gap-space-md">
                <Eyebrow>Collection</Eyebrow>
                <span className="text-tech-sm text-muted-foreground">{collection.count}</span>
              </div>
              <div className="flex flex-col gap-space-sm">
                <h3 className="text-headline-md">{collection.title}</h3>
                <p className="text-body-md text-muted-foreground">{collection.description}</p>
              </div>
              <div className="flex items-center justify-between gap-space-md">
                <span className="text-tech-sm">Role: {collection.role}</span>
                <a href="#" className={buttonStyles("link")}>
                  Open →
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Memory() {
  return (
    <Section>
      <div className="grid gap-space-xl lg:grid-cols-12">
        <div className="flex flex-col gap-space-lg lg:col-span-7">
          <BandHeader eyebrow="Its story" title="Wear memory" description="Moments and notes that belong to this coat." />
          <div className="flex flex-col gap-space-md">
            {memories.map((memory) => (
              <Card key={memory.title} tone="muted">
                <div className="flex items-center justify-between gap-space-md">
                  <span className="text-tech-sm">{memory.title}</span>
                  <span className="text-tech-sm text-muted-foreground">{memory.when}</span>
                </div>
                <p className="text-body-md">{memory.text}</p>
              </Card>
            ))}
          </div>
        </div>

        <Card className="lg:col-span-5 lg:self-start">
          <Eyebrow>Through the year</Eyebrow>
          <h3 className="text-headline-md">Mostly October to March</h3>
          <p className="text-body-md text-muted-foreground">
            It lives in the cold months and peaks around December. It is entering its season now.
          </p>
          <dl className="flex flex-col gap-space-sm">
            <SpecRow label="Peak" value="December · 6 wears" />
            <SpecRow label="Last worn" value="4 days ago" />
            <SpecRow label="Per wear" value="€77" />
          </dl>
        </Card>
      </div>
    </Section>
  );
}

function Details() {
  return (
    <Container className="pb-space-xl">
      <details className="rounded-lg bg-surface-container-low p-space-lg">
        <summary className="cursor-pointer text-headline-sm">Garment details</summary>
        <dl className="mt-space-md flex max-w-xl flex-col gap-space-sm">
          <SpecRow label="Size" value={garment.size} />
          <SpecRow label="Condition" value={garment.condition} />
          <SpecRow
            label="Colours"
            value={
              <span className="flex items-center justify-end gap-space-sm">
                <ColorDots colors={garment.colors} />
                {garment.colors.map((color) => color.name).join(", ")}
              </span>
            }
          />
          <SpecRow label="Materials" value={garment.materials.join(", ")} />
          <SpecRow label="Added" value={garment.added} />
          <SpecRow label="Notes" value={garment.notes} />
        </dl>
      </details>
    </Container>
  );
}

export function GarmentLab(): ReactNode {
  return (
    <>
      <Container className="pt-space-md">
        <p className="rounded-lg border border-dashed border-border bg-surface-container-low p-space-md text-tech-sm text-muted-foreground">
          DESIGN LAB · ROUND 6 · SAMPLE DATA (nothing here calls the API)
        </p>
      </Container>
      <Ribbon />
      <Hero />
      <Outfits />
      <Companions />
      <Collections />
      <Memory />
      <Details />
    </>
  );
}
