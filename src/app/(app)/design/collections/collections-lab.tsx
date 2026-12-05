"use client";

import { useState } from "react";

import { buttonStyles, Button } from "@/shared/components/koyun/button";
import { ImageBadge } from "@/shared/components/koyun/card";
import { SearchField } from "@/shared/components/koyun/filters";
import { Fold } from "@/shared/components/koyun/fold";
import { Chip } from "@/shared/components/koyun/garment-grid";
import { Container, Eyebrow, SectionHeader } from "@/shared/components/koyun/layout";
import { LookCard, LookMoreTile } from "@/shared/components/koyun/look-card";
import { Reveal } from "@/shared/components/koyun/reveal";
import { cn } from "@/shared/lib/utils";

// Collections list (approved mockup "lab C"): the three most recent collections as editorial
// blocks, then every other collection as a grid of covers, then the archived ones folded away.
// Everything below is sample data: in the real app it all comes from the backend.

const PHOTO_KEYS = [
  "AB6AXuBT3ger6SxF6IK3Q41R5Qve7wr6DK6dJX_NbNiZex0HwqGPlwgUVeTo9MwJ15Z-Eq6CEH8GxbOD6mQZTcK30APgjITkyd_E7W40Dghu2v95kT5LkMBO-4oqEuQb2hB4wlJT8TzTZkg381ERxu4LNGp6FkcuIihv4OWpc3HkCqiD_hek6ePSS89jDiNR1zol9tCLgMEYRm7nAkat9OSEpyJdC-T1pcOSoMlMGXkQPrQ",
  "AB6AXuBjrjXm9AG_Pzy5tZ1Tw8p9ZtOkvUt7fMa2YDbQCCUY79oBl0vrC-iLVUXYLU-Fxboa1rlfi4FFp2Wm_8dUKM92FrmOH-FBjWdYnhhiOZe5L7c6Q0zOiv7u2paUboKfRpD9dbaDS_IolkNT-nMc23Z6yi_kqzu7b0L2JFJ5CZSWxBprtn3DCe6k6et992Dc6yQypnvYGT9jq6k2uYkRGtoFI78zswjODHZPXIWWiiQ",
  "AB6AXuArDLyjK8a2DRl5cyw_J7pWYEu5-MwWpaZ0x1zYBphoJnubv1QKzPv9Qi08_2avpUGqP-uAPvYwjjNHz98dDNZY_Ege-O7nsnWzquiYWFT1Xh38UO1PYVV-LH8WfZ_w0kcU9vN_-0kgkKUeNld-HOjPgOKIq254ap4kEwax4F6lm6iycfMHDFwgCJ2MRyLCPXre_yLsPtQ5XuGF4uK4G0CQXKmlMBZN8f2kqdWhlIc",
  "AB6AXuC4SYQcaufG5xCF1HT0lDm1KJUN9EQlkRnhmXgRTtAUrD83jEfrWMRb-q7GWXPrNUA0RL-mSu3fYVtrQKCyd_v5t2D-kk-o_eoOnu9iGFIWWFh4gs0pKtv06fPAweuwk8oKOL0OcqdNcYLfat3c4c-b7K7mLhMol5z4ZhLzkHMXS_ReGt73AUIA_98VnMEJL8gBzMCO5xJiZbPYl3oQCMwP5OOc0IWeACO16bsRg6A",
] as const;

/** Sample photo number `i`, cycling through the four we have. */
const photo = (i: number) =>
  `https://lh3.googleusercontent.com/aida-public/${PHOTO_KEYS[i % PHOTO_KEYS.length]}`;

// Style is a closed vocabulary from the backend, proposed by AI and confirmed by the user.
const STYLES = [
  "British Heritage",
  "Ivy",
  "Workwear",
  "Smart Casual",
  "Minimal",
  "Mediterranean",
  "Evening",
] as const;

type Collection = {
  name: string;
  style: string;
  style2: string | null;
  vision: string;
  pieces: number;
  outfits: number;
};

const SEED: ReadonlyArray<Collection> = [
  { name: "Quiet Utility", style: "Workwear", style2: "British Heritage", vision: "Workwear I can wear to the office: honest fabrics, muted greens and browns, nothing that shouts.", pieces: 24, outfits: 9 },
  { name: "Weekend in the Country", style: "British Heritage", style2: null, vision: "Layers for long walks and a pub lunch. Wax, wool, boots that can take mud.", pieces: 18, outfits: 5 },
  { name: "Lisbon, May", style: "Mediterranean", style2: "Smart Casual", vision: "Ten days, one bag. Linen, a light jacket, shoes that walk all day.", pieces: 11, outfits: 2 },
  { name: "Black Tie, Mostly", style: "Evening", style2: null, vision: "The few evenings a year that ask for more.", pieces: 6, outfits: 0 },
  { name: "Campus Autumn", style: "Ivy", style2: null, vision: "Oxford cloth, repp ties, loafers worn in.", pieces: 15, outfits: 7 },
  { name: "Fridays", style: "Smart Casual", style2: null, vision: "Office, but loose.", pieces: 12, outfits: 4 },
  { name: "The Grey Edit", style: "Minimal", style2: null, vision: "Grey, navy, white. Nothing else.", pieces: 14, outfits: 6 },
  { name: "Shooting Season", style: "British Heritage", style2: null, vision: "Tweed and moleskin for October.", pieces: 9, outfits: 3 },
  { name: "Studio Days", style: "Workwear", style2: "Minimal", vision: "Things I can get paint on.", pieces: 10, outfits: 2 },
  { name: "Summer Wedding", style: "Evening", style2: "Mediterranean", vision: "Light suits, no tie, good shoes.", pieces: 7, outfits: 1 },
];

const ROUND_SUFFIX = ["II", "III", "IV", "V"] as const;

// The seed expanded to 50, most recent first, so the grid can be judged at scale.
const ALL: ReadonlyArray<Collection> = Array.from({ length: 50 }, (_, i) => {
  const seed = SEED[i % SEED.length];
  const round = Math.floor(i / SEED.length);
  if (!seed) {
    throw new Error("Sample seed is empty");
  }
  return {
    ...seed,
    name: round ? `${seed.name} ${ROUND_SUFFIX[round - 1] ?? round}` : seed.name,
    pieces: seed.pieces + round,
    outfits: seed.outfits ? seed.outfits + round : 0,
  };
});

const ARCHIVED = [
  { name: "Winter 2025", meta: "21 pieces · 12 outfits" },
  { name: "Wedding season", meta: "9 pieces · 4 outfits" },
] as const;

// The "missing" line comes from the backend's diagnosis per collection; only some have one.
const MISSING: Readonly<Record<string, string>> = {
  "Quiet Utility": "a light layer for spring",
  "Lisbon, May": "evening shoes",
};

const LAB_TOTALS = [4, 10, 50] as const;
const PAGE = 12;
const FILTERS_FROM = 12;

const matchesStyle = (collection: Collection, style: string) =>
  collection.style === style || collection.style2 === style;

function StyleLine({ collection }: { collection: Collection }) {
  return (
    <Eyebrow>
      {collection.style}
      {collection.style2 ? ` · ${collection.style2}` : ""}
    </Eyebrow>
  );
}

function Counts({ collection }: { collection: Collection }) {
  return (
    <div className="flex gap-space-md text-body-sm text-muted-foreground">
      <span>{collection.pieces} pieces</span>
      <span>{collection.outfits ? `${collection.outfits} outfits` : "No outfits yet"}</span>
    </div>
  );
}

/**
 * Up to four looks in a row. With more than four outfits the last tile says "+N more outfits".
 * A collection with no outfits yet shows four of its pieces, faded. On mobile only two fit.
 */
function LooksRow({ collection, offset }: { collection: Collection; offset: number }) {
  const hideOnMobile = (i: number) => (i >= 2 ? "hidden md:flex" : undefined);

  if (!collection.outfits) {
    return (
      <div className="grid w-full grid-cols-2 gap-gutter md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <LookCard
            key={i}
            href="#"
            lead={{ src: photo(offset + i), alt: `A piece from ${collection.name}` }}
            className={cn("opacity-60", hideOnMobile(i))}
          />
        ))}
      </div>
    );
  }

  const shown = Math.min(collection.outfits, 4);
  const rest = collection.outfits - 3;
  return (
    <div className="grid w-full grid-cols-2 gap-gutter md:grid-cols-4">
      {Array.from({ length: shown }, (_, i) =>
        i === 3 && rest > 1 ? (
          <div key={i} className={hideOnMobile(i)}>
            <LookMoreTile href="#" count={rest} label="more outfits" />
          </div>
        ) : (
          <LookCard
            key={i}
            href="#"
            lead={{ src: photo(offset + i), alt: `Outfit ${i + 1} from ${collection.name}` }}
            className={hideOnMobile(i)}
          />
        ),
      )}
    </div>
  );
}

/**
 * One recent collection as an editorial side block: text in 3/12, looks in 9/12. Local
 * because Block's title is a fixed h3 headline-md and this one is an h2 headline-lg link.
 * The way in ("Open collection") sits under the looks, where the eye ends.
 */
function RecentBlock({ collection, offset }: { collection: Collection; offset: number }) {
  const missing = MISSING[collection.name];
  return (
    <article className="grid gap-space-lg lg:grid-cols-12 lg:gap-gutter">
      <div className="flex flex-col items-start gap-space-sm lg:col-span-3">
        <StyleLine collection={collection} />
        <h2 className="text-headline-lg">
          <a href="#" className="hover:underline hover:decoration-border hover:underline-offset-4">
            {collection.name}
          </a>
        </h2>
        <p className="text-headline-sm font-normal italic text-muted-foreground">{collection.vision}</p>
        <Counts collection={collection} />
        {missing ? (
          // A quiet pointer to the collection's own "What it is missing" band. The list does not sell.
          <a href="#" className="group inline-flex gap-space-xs text-body-md text-muted-foreground">
            Missing
            <span className="font-medium text-foreground group-hover:underline group-hover:decoration-border group-hover:underline-offset-4">
              {missing} →
            </span>
          </a>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-col items-start gap-space-md lg:col-span-9">
        <LooksRow collection={collection} offset={offset} />
        <a href="#" className={buttonStyles("link")}>
          Open collection →
        </a>
      </div>
    </article>
  );
}

/** A cover in the "All collections" grid. A draft has no outfit photo yet: four pieces instead. */
function Cover({ collection, index }: { collection: Collection; index: number }) {
  return (
    <article
      className="group flex flex-col gap-space-xs animate-in fade-in slide-in-from-bottom-3 duration-700 ease-out motion-reduce:animate-none"
      // Stagger within each page of 12, so appended covers come in one after another.
      // Delay and fill mode are data for the stagger: each cover stays hidden until its turn.
      style={{ animationDelay: `${(index % PAGE) * 40}ms`, animationFillMode: "backwards" }}
    >
      {collection.outfits ? (
        <div className="mb-space-sm aspect-4/5 overflow-hidden rounded-lg border border-border bg-surface-container">
          <img
            className="size-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none"
            src={photo(index + 3)}
            alt={`Cover of ${collection.name}`}
          />
        </div>
      ) : (
        <div className="relative mb-space-sm grid aspect-4/5 grid-cols-2 gap-0.5 overflow-hidden rounded-lg border border-border bg-surface-container">
          {[0, 1, 2, 3].map((k) => (
            <img
              key={k}
              className="size-full object-cover opacity-85"
              src={photo(index + k)}
              alt={k === 0 ? `Pieces in ${collection.name}` : ""}
            />
          ))}
          <ImageBadge>Draft</ImageBadge>
        </div>
      )}
      <StyleLine collection={collection} />
      <h3 className="text-headline-sm font-normal">
        <a href="#" className="group-hover:underline group-hover:decoration-border group-hover:underline-offset-4">
          {collection.name}
        </a>
      </h3>
      <Counts collection={collection} />
    </article>
  );
}

export function CollectionsLab() {
  // Lab only: how many collections this user has.
  const [total, setTotal] = useState<number>(50);
  // Lab only: in the real app filter, search and paging are backend query params
  // (style, q, cursor); here they are simulated over the sample list.
  const [style, setStyle] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);

  const resetFilters = () => {
    setStyle(null);
    setQuery("");
    setShown(PAGE);
  };

  // In the real app: GET …/collections?sort=recent&limit=3 for the recent blocks.
  const list = ALL.slice(0, total);
  const recent = list.slice(0, 3);
  const rest = list.slice(recent.length);
  const useFilters = rest.length >= FILTERS_FROM;

  const needle = query.trim().toLowerCase();
  const filtered = rest.filter(
    (collection) =>
      (!style || matchesStyle(collection, style)) &&
      (!needle || collection.name.toLowerCase().includes(needle)),
  );
  const styleCounts = STYLES.map((name) => ({
    name,
    count: rest.filter((collection) => matchesStyle(collection, name)).length,
  })).filter((item) => item.count > 0);

  // "Show more" grows the slice: covers already on screen keep their key, so React leaves
  // them alone and only the new page animates in.
  const page = useFilters ? filtered.slice(0, shown) : filtered;

  return (
    <>
      <Container>
        <Reveal className="pb-16 pt-space-xl">
          <SectionHeader
            as="h1"
            eyebrow={`Your wardrobe · ${total} collections`}
            title="Collections"
            description="Each one is a way you want to dress. Koyun builds the outfits inside them."
            actions={
              <a href="#" className={buttonStyles("primary")}>
                New collection
              </a>
            }
            className="mb-0"
          />
        </Reveal>

        <div className="flex flex-col gap-14 pb-20 md:gap-20 md:pb-30">
          {recent.map((collection, i) => (
            <Reveal key={collection.name}>
              <RecentBlock collection={collection} offset={i} />
            </Reveal>
          ))}
        </div>

        {/* With only a few collections, the recent blocks are the whole page. */}
        {rest.length > 0 ? (
          <section className="pb-24">
            <Reveal className="mb-space-xl flex flex-col gap-space-lg lg:flex-row lg:items-end lg:justify-between">
              <div className="flex max-w-3xl flex-col gap-space-sm">
                <Eyebrow>{style || needle ? `${filtered.length} of ${rest.length}` : `${rest.length} more`}</Eyebrow>
                <h2 className="text-headline-lg">All collections</h2>
              </div>
              {useFilters ? (
                <SearchField
                  aria-label="Search collections"
                  placeholder="Search collections"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setShown(PAGE);
                  }}
                  className="w-full max-w-xs"
                />
              ) : null}
            </Reveal>

            {useFilters ? (
              <div
                role="group"
                aria-label="Style"
                className="no-scrollbar -mx-margin-mobile mb-space-xl flex gap-space-xs overflow-x-auto px-margin-mobile md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
              >
                <Chip
                  selected={!style}
                  onClick={() => {
                    setStyle(null);
                    setShown(PAGE);
                  }}
                >
                  All<span className="opacity-60">{rest.length}</span>
                </Chip>
                {styleCounts.map((item) => (
                  <Chip
                    key={item.name}
                    selected={style === item.name}
                    onClick={() => {
                      setStyle(item.name);
                      setShown(PAGE);
                    }}
                  >
                    {item.name}
                    <span className="opacity-60">{item.count}</span>
                  </Chip>
                ))}
              </div>
            ) : null}

            {page.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-gutter gap-y-space-xl md:grid-cols-3 xl:grid-cols-4">
                {page.map((collection, i) => (
                  <Cover key={collection.name} collection={collection} index={i} />
                ))}
              </div>
            ) : (
              <p className="py-16 text-center text-body-md text-muted-foreground">
                No collections match.{" "}
                <button type="button" className={buttonStyles("link")} onClick={resetFilters}>
                  Clear filters
                </button>
              </p>
            )}

            {useFilters && filtered.length > shown ? (
              <div className="mt-16 flex flex-col items-center gap-space-sm">
                <span className="text-body-sm text-muted-foreground">
                  Showing {shown} of {filtered.length}
                </span>
                <Button variant="secondary" onClick={() => setShown(shown + PAGE)}>
                  Show more
                </Button>
              </div>
            ) : null}
          </section>
        ) : null}

        <Reveal className="pb-24">
          <Fold label={`Archived · ${ARCHIVED.length}`}>
            <div className="flex flex-col">
              {ARCHIVED.map((archived, i) => (
                <a
                  key={archived.name}
                  href="#"
                  className="flex items-center gap-space-md border-t border-border py-space-md first:border-t-0"
                >
                  <div className="size-12 shrink-0 overflow-hidden rounded-sm bg-surface-container opacity-70 grayscale">
                    <img className="size-full object-cover" src={photo(i + 1)} alt="" />
                  </div>
                  <span className="flex-1 text-body-md">{archived.name}</span>
                  <span className="text-body-sm text-muted-foreground">{archived.meta}</span>
                </a>
              ))}
            </div>
          </Fold>
        </Reveal>
      </Container>

      <div className="fixed bottom-space-md right-space-md z-10 flex items-center gap-space-sm rounded-lg border border-border bg-surface-container-lowest px-space-sm py-space-xs text-label-sm">
        <span className="text-muted-foreground">Lab · collections:</span>
        {LAB_TOTALS.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={total === n}
            onClick={() => {
              setTotal(n);
              resetFilters();
            }}
            className={cn(
              "underline underline-offset-4",
              total === n ? "decoration-foreground" : "decoration-border",
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </>
  );
}
