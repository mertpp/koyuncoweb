"use client";

import { useCallback, useState } from "react";

import { Button, buttonStyles } from "@/shared/components/koyun/button";
import { Card, GarmentCard, ImageBadge } from "@/shared/components/koyun/card";
import { Drawer } from "@/shared/components/koyun/drawer";
import { Select } from "@/shared/components/koyun/field";
import { SearchField } from "@/shared/components/koyun/filters";
import { Fold } from "@/shared/components/koyun/fold";
import { Chip } from "@/shared/components/koyun/garment-grid";
import {
  Block,
  Container,
  Section,
  SectionHeader,
} from "@/shared/components/koyun/layout";
import { LookCard } from "@/shared/components/koyun/look-card";
import { Reveal } from "@/shared/components/koyun/reveal";
import { cn } from "@/shared/lib/utils";

// Collection detail design lab. Sample data only: every text, number, role, outfit and
// suggestion below will come from the backend. Nothing is computed here: the buttons only
// change what this lab shows, and each one names what the real page will call.
//
// The page reads in order: what the collection is (header), what it already gives you
// (outfits), how it holds together (pieces by role) and what it is missing (suggestions).

const photoKeys = [
  "AB6AXuBT3ger6SxF6IK3Q41R5Qve7wr6DK6dJX_NbNiZex0HwqGPlwgUVeTo9MwJ15Z-Eq6CEH8GxbOD6mQZTcK30APgjITkyd_E7W40Dghu2v95kT5LkMBO-4oqEuQb2hB4wlJT8TzTZkg381ERxu4LNGp6FkcuIihv4OWpc3HkCqiD_hek6ePSS89jDiNR1zol9tCLgMEYRm7nAkat9OSEpyJdC-T1pcOSoMlMGXkQPrQ",
  "AB6AXuBjrjXm9AG_Pzy5tZ1Tw8p9ZtOkvUt7fMa2YDbQCCUY79oBl0vrC-iLVUXYLU-Fxboa1rlfi4FFp2Wm_8dUKM92FrmOH-FBjWdYnhhiOZe5L7c6Q0zOiv7u2paUboKfRpD9dbaDS_IolkNT-nMc23Z6yi_kqzu7b0L2JFJ5CZSWxBprtn3DCe6k6et992Dc6yQypnvYGT9jq6k2uYkRGtoFI78zswjODHZPXIWWiiQ",
  "AB6AXuArDLyjK8a2DRl5cyw_J7pWYEu5-MwWpaZ0x1zYBphoJnubv1QKzPv9Qi08_2avpUGqP-uAPvYwjjNHz98dDNZY_Ege-O7nsnWzquiYWFT1Xh38UO1PYVV-LH8WfZ_w0kcU9vN_-0kgkKUeNld-HOjPgOKIq254ap4kEwax4F6lm6iycfMHDFwgCJ2MRyLCPXre_yLsPtQ5XuGF4uK4G0CQXKmlMBZN8f2kqdWhlIc",
  "AB6AXuC4SYQcaufG5xCF1HT0lDm1KJUN9EQlkRnhmXgRTtAUrD83jEfrWMRb-q7GWXPrNUA0RL-mSu3fYVtrQKCyd_v5t2D-kk-o_eoOnu9iGFIWWFh4gs0pKtv06fPAweuwk8oKOL0OcqdNcYLfat3c4c-b7K7mLhMol5z4ZhLzkHMXS_ReGt73AUIA_98VnMEJL8gBzMCO5xJiZbPYl3oQCMwP5OOc0IWeACO16bsRg6A",
] as const;

/** Sample photo number `index`, cycling through the four lab photos. */
function photo(index: number) {
  return `https://lh3.googleusercontent.com/aida-public/${photoKeys[index % photoKeys.length]}`;
}

const outfitNames = [
  "Monday office",
  "Rainy Saturday",
  "Casual dinner",
  "Travel day",
  "Sunday walk",
  "Client lunch",
  "Market morning",
  "Train to Bilbao",
  "Late autumn",
] as const;

const outfits: ReadonlyArray<{ name: string; pieces: number; index: number }> = outfitNames.map(
  (name, index) => ({ name, pieces: 4 + (index % 2), index }),
);

/** How many outfits and pieces per role group show before "Show all". One row. */
const visibleCount = 4;

// Roles: closed vocabulary from the backend. "Not sorted yet" is a piece without a role.
const roles = ["Core", "Supporting", "Experimental", "Tension", "Not sorted yet"] as const;
type Role = (typeof roles)[number];

const roleGroups: ReadonlyArray<{
  role: Role;
  title: string;
  text: string;
  items: ReadonlyArray<readonly [name: string, brand: string]>;
}> = [
  {
    role: "Core",
    title: "The backbone",
    text: "Four pieces most outfits start from. The waxed jacket and the olive trousers appear in seven of the nine looks.",
    items: [
      ["Bedale Waxed Jacket", "Barbour"],
      ["Fatigue Trouser", "orSlow"],
      ["Alden 990", "Alden"],
      ["Oxford Shirt", "Drake's"],
    ],
  },
  {
    role: "Supporting",
    title: "The quiet ones",
    text: "They fill the gaps without asking for attention. You could swap any of them and the collection would still read the same.",
    items: [
      ["The Row Knit", "The Row"],
      ["Boiled Wool Trouser", "Margaret Howell"],
      ["Grey Tee", "Sunspel"],
      ["Wool Socks", "Pantherella"],
      ["White Tee", "Sunspel"],
      ["Navy Knit", "John Smedley"],
      ["Chambray Shirt", "Kapital"],
      ["Belt", "Anderson's"],
      ["Wool Scarf", "Begg & Co"],
      ["Watch Cap", "Hender Scheme"],
      ["Henley", "Merz b. Schwanen"],
      ["Olive Chino", "Rota"],
      ["Field Socks", "Rototo"],
      ["Canvas Tote", "Filson"],
    ],
  },
  {
    role: "Experimental",
    title: "Trying something",
    text: "Pieces you added to see if they fit. The selvedge denim is already earning its place; the bucket hat not yet.",
    items: [
      ["Raw Selvedge Denim", "Iron Heart"],
      ["Bucket Hat", "Engineered Garments"],
    ],
  },
  {
    role: "Tension",
    title: "Pulling against it",
    text: "Deliberately off the vision. The cream cardigan softens the workwear: keep it if you like that friction, drop it if the collection should stay strict.",
    items: [
      ["Cream Cardigan", "Lemaire"],
      ["Loafer", "J.M. Weston"],
    ],
  },
  {
    role: "Not sorted yet",
    title: "Waiting for a place",
    text: "You added these without a role and Koyun hasn't placed them yet. Pick one in Edit, or let Koyun suggest it.",
    items: [
      ["Grey Hoodie", "Reigning Champ"],
      ["Chelsea Boot", "Blundstone"],
    ],
  },
];

type Piece = { id: string; name: string; brand: string; role: Role; photo: string };

// Flattened once so each piece keeps its role in lab state (the backend returns it per piece).
const initialPieces: ReadonlyArray<Piece> = roleGroups
  .flatMap((group) => group.items.map(([name, brand]) => ({ name, brand, role: group.role })))
  .map((piece, index) => ({ ...piece, id: `piece-${index}`, photo: photo(index) }));

const categories = ["All", "Outerwear", "Tops", "Bottoms", "Shoes", "Accessories"] as const;
type Category = (typeof categories)[number];

const wardrobe = [
  "Canvas Chore Coat",
  "Linen Overshirt",
  "Navy Blazer",
  "Brown Suede Belt",
  "Grey Hoodie",
  "Chelsea Boot",
  "Field Jacket",
  "Corduroy Trouser",
  "Merino Polo",
  "Denim Jacket",
  "Rugby Shirt",
  "Cargo Pant",
  "Desert Boot",
  "Shawl Cardigan",
  "Flannel Shirt",
  "Running Shoe",
  "Down Vest",
  "Linen Trouser",
] as const;

/** Pages the simulated wardrobe list has; the real one is paged by the backend (cursor). */
const wardrobePages = 3;

const candidates = [
  { name: "Canvas Chore Coat", brand: "Carhartt WIP", why: "Fills the spring gap and matches the olive.", photo: photo(1) },
  { name: "Brown Suede Belt", brand: "Anderson's", why: "Ties the Alden to the trousers in four looks.", photo: photo(2) },
  { name: "Linen Overshirt", brand: "Universal Works", why: "A lighter core layer for warm days.", photo: photo(3) },
] as const;

type Decision = "kept" | "gone";

const partnerProducts = [
  { name: "Canvas Chore Coat", brand: "Le Laboureur", price: "€ 189", why: "The workwear classic, in the olive your trousers already carry.", photo: photo(2) },
  { name: "Linen Overshirt", brand: "Arpenteur", price: "€ 220", why: "Light enough for June, structured enough for the office.", photo: photo(3) },
  { name: "Cotton Field Jacket", brand: "Nigel Cabourn", price: "€ 340", why: "A spring cousin of your waxed jacket, without the weight.", photo: photo(4) },
] as const;

const leftOut = [
  { piece: "Navy Blazer · Suitsupply", reason: "Too formal for the vision" },
  { piece: "White Sneakers · Common Projects", reason: "You said: not with workwear" },
  { piece: "Graphic Tee · Stüssy", reason: "Too loud" },
  { piece: "Black Chinos · COS", reason: "Overlaps the olive trousers" },
] as const;

export function CollectionLab() {
  const [pieces, setPieces] = useState<ReadonlyArray<Piece>>(initialPieces);
  const [editing, setEditing] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Real app: DELETE of the piece from the collection is a backend gap (no endpoint yet).
  function removePiece(id: string) {
    setPieces((current) => current.filter((piece) => piece.id !== id));
  }

  // Real app: PUT …/collections/{c}/garments/{g} with the new role.
  function changeRole(id: string, role: Role) {
    setPieces((current) => current.map((piece) => (piece.id === id ? { ...piece, role } : piece)));
  }

  return (
    <>
      <Container>
        <Header />
        <section className="pb-24">
          <Reveal>
            <Block
              eyebrow="Outfits"
              title="Nine looks so far"
              text="Most of them lean on the waxed jacket. The two without it are the ones you wear least."
            >
              <OutfitGrid />
            </Block>
          </Reveal>
        </section>
      </Container>

      <Section>
        <Reveal>
          <SectionHeader
            eyebrow={`The pieces · ${pieces.length}`}
            title="How it holds together"
            description="Grouped by the job each piece does in the collection."
            actions={
              <>
                <Button variant="secondary" aria-pressed={editing} onClick={() => setEditing(!editing)}>
                  {editing ? "Done" : "Edit"}
                </Button>
                <Button onClick={() => setDrawerOpen(true)}>Add pieces</Button>
              </>
            }
          />
        </Reveal>
        <div className="flex flex-col gap-16 md:gap-20">
          {roleGroups.map((group) => (
            <Reveal key={group.role}>
              <RoleGroup
                role={group.role}
                title={group.title}
                text={group.text}
                pieces={pieces.filter((piece) => piece.role === group.role)}
                editing={editing}
                onRemove={removePiece}
                onRoleChange={changeRole}
                onAdd={() => setDrawerOpen(true)}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <MissingBand />

      <AddPiecesDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </>
  );
}

/** Back link, status, style, name, vision, counts and the two page actions. */
function Header() {
  return (
    <Reveal>
      <header className="flex flex-col gap-space-xl pb-16 pt-space-xl">
        <div className="flex items-center justify-between gap-space-md">
          <a href="#" className={buttonStyles("link")}>
            ← Collections
          </a>
          <span className="rounded-sm border border-border px-space-sm py-space-xs text-tech-sm uppercase text-muted-foreground">
            Active · edited 3 days ago
          </span>
        </div>
        <div className="flex flex-col gap-space-xs">
          {/* Style: closed vocabulary from the backend, proposed by AI, confirmed by the user. */}
          <SectionHeader
            as="h1"
            className="mb-0"
            eyebrow="Workwear · British Heritage"
            title="Quiet Utility"
            description="Workwear I can wear to the office: honest fabrics, muted greens and browns, nothing that shouts."
            actions={
              <>
                <a href="#" className={buttonStyles("secondary")}>
                  Edit details
                </a>
                <a href="#" className={buttonStyles("primary")}>
                  Build an outfit
                </a>
              </>
            }
          />
          <p className="flex gap-space-md text-body-sm text-muted-foreground">
            <span>24 pieces</span>
            <span>9 outfits</span>
          </p>
        </div>
      </header>
    </Reveal>
  );
}

/** Four looks, then "Show all 9" opens the rest in place. */
function OutfitGrid() {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? outfits : outfits.slice(0, visibleCount);

  return (
    <div className="grid grid-cols-2 gap-gutter-mobile md:grid-cols-4 md:gap-gutter">
      {shown.map((outfit) => (
        <LookCard
          key={outfit.name}
          href="#"
          lead={{ src: photo(outfit.index), alt: `${outfit.name} outfit` }}
          strip={[1, 2, 3].map((offset) => ({
            src: photo(outfit.index + offset),
            alt: `Piece ${offset} of ${outfit.name}`,
          }))}
          caption={
            <span className="flex flex-col">
              <span className="text-label-md text-foreground">{outfit.name}</span>
              <span className="text-body-sm text-muted-foreground">{outfit.pieces} pieces</span>
            </span>
          }
        />
      ))}
      {outfits.length > visibleCount ? (
        <ShowAllButton expanded={showAll} total={outfits.length} onToggle={() => setShowAll(!showAll)} />
      ) : null}
    </div>
  );
}

function ShowAllButton({
  expanded,
  total,
  onToggle,
}: {
  expanded: boolean;
  total: number;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={onToggle}
      className={buttonStyles("link", "col-span-full justify-self-start")}
    >
      {expanded ? "Show less" : `Show all ${total}`}
    </button>
  );
}

/** One role as a side block: one row of pieces, the rest behind "Show all". */
function RoleGroup({
  role,
  title,
  text,
  pieces,
  editing,
  onRemove,
  onRoleChange,
  onAdd,
}: {
  role: Role;
  title: string;
  text: string;
  pieces: ReadonlyArray<Piece>;
  editing: boolean;
  onRemove: (id: string) => void;
  onRoleChange: (id: string, role: Role) => void;
  onAdd: () => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? pieces : pieces.slice(0, visibleCount);

  return (
    <Block eyebrow={`${role} · ${pieces.length}`} title={title} text={text}>
      <div className="grid grid-cols-2 gap-gutter-mobile md:grid-cols-4 md:gap-gutter">
        {shown.map((piece) => (
          <PieceTile
            key={piece.id}
            piece={piece}
            editing={editing}
            onRemove={() => onRemove(piece.id)}
            onRoleChange={(next) => onRoleChange(piece.id, next)}
          />
        ))}
        {editing ? (
          <button
            type="button"
            onClick={onAdd}
            className="flex aspect-3/4 items-center justify-center rounded-lg border border-dashed border-border text-label-md text-muted-foreground transition hover:text-foreground"
          >
            + Add
          </button>
        ) : null}
        {pieces.length > visibleCount ? (
          <ShowAllButton expanded={showAll} total={pieces.length} onToggle={() => setShowAll(!showAll)} />
        ) : null}
      </div>
    </Block>
  );
}

function isRole(value: string): value is Role {
  return roles.some((role) => role === value);
}

/** A piece of the collection; in Edit mode it gains a remove button and a role select. */
function PieceTile({
  piece,
  editing,
  onRemove,
  onRoleChange,
}: {
  piece: Piece;
  editing: boolean;
  onRemove: () => void;
  onRoleChange: (role: Role) => void;
}) {
  return (
    <div className="flex flex-col gap-space-xs">
      <div className="relative">
        <a
          href="#"
          className={cn(
            "block rounded-lg",
            editing && "outline-1 outline-offset-2 outline-dashed outline-border",
          )}
        >
          <GarmentCard size="compact" imageSrc={piece.photo} imageAlt={piece.name} meta={piece.brand} title={piece.name} />
        </a>
        {editing ? (
          <button
            type="button"
            onClick={onRemove}
            title="Remove from collection"
            aria-label={`Remove ${piece.name}`}
            className="absolute right-space-sm top-space-sm flex size-8 items-center justify-center rounded-full border border-border bg-background/90 text-body-lg backdrop-blur-lg"
          >
            ×
          </button>
        ) : null}
      </div>
      {editing ? (
        <Select
          aria-label={`Role of ${piece.name}`}
          value={piece.role}
          onChange={(event) => {
            const next = event.target.value;
            if (isRole(next)) {
              onRoleChange(next);
            }
          }}
          className="py-space-xs text-body-sm"
        >
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </Select>
      ) : null}
    </div>
  );
}

/** Grey band: the one gap, pieces you already own that could fill it, and partner products. */
function MissingBand() {
  const [decisions, setDecisions] = useState<Record<string, Decision | undefined>>({});

  // Real app: keeping or leaving out a suggestion is a backend gap (no endpoint yet).
  function decide(name: string, decision: Decision) {
    setDecisions((current) => ({ ...current, [name]: decision }));
  }

  return (
    <Section tone="muted">
      <Reveal>
        <SectionHeader className="mb-space-md" eyebrow="What it is missing" title="A light layer for spring" />
        <p className="mb-space-xl max-w-2xl text-body-lg text-muted-foreground">
          Everything here is built for cold months. Between April and June the collection has no outer layer, so
          the outfits fall apart.
        </p>
      </Reveal>

      <div className="flex flex-col gap-20">
        <Reveal>
          <Block
            eyebrow="From your wardrobe"
            title="Already yours"
            text={`Keep the ones that fit; the others go to "Left out" with your reason.`}
          >
            <div className="grid gap-gutter md:grid-cols-3">
              {candidates.map((candidate) => {
                const decision = decisions[candidate.name];
                return (
                  <Card
                    key={candidate.name}
                    elevated
                    className={cn(
                      "p-space-md transition duration-500",
                      decision === "kept" && "border-primary",
                      decision === "gone" && "opacity-35 grayscale",
                    )}
                  >
                    <div className="relative aspect-4/3 overflow-hidden rounded-sm bg-surface-container">
                      <img className="size-full object-cover" src={candidate.photo} alt={candidate.name} />
                      <ImageBadge>Suggested</ImageBadge>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-label-md">{candidate.name}</span>
                      <span className="text-body-sm text-muted-foreground">{candidate.brand}</span>
                    </div>
                    <p className="text-body-md text-muted-foreground">{candidate.why}</p>
                    <div className="mt-auto grid grid-cols-2 gap-space-sm">
                      <Button aria-pressed={decision === "kept"} onClick={() => decide(candidate.name, "kept")}>
                        Keep
                      </Button>
                      <Button
                        variant="secondary"
                        aria-pressed={decision === "gone"}
                        onClick={() => decide(candidate.name, "gone")}
                      >
                        Leave out
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </Block>
        </Reveal>

        <Reveal>
          <Block
            eyebrow="Or find it"
            title="If you want to buy one"
            text="Chosen for this collection, not for the season's trends. Partner products are always labelled."
          >
            <div className="grid gap-gutter md:grid-cols-3">
              {partnerProducts.map((product) => (
                <Card key={product.name} elevated className="p-space-md">
                  <div className="relative aspect-4/3 overflow-hidden rounded-sm bg-surface-container">
                    <img
                      className="size-full object-cover"
                      src={product.photo}
                      alt={`${product.name} by ${product.brand}`}
                    />
                    {/* Partner products are always labelled (doc/DESIGN.md). */}
                    <ImageBadge>Partner</ImageBadge>
                  </div>
                  <div className="flex items-baseline justify-between gap-space-sm">
                    <div className="flex flex-col">
                      <span className="text-label-md">{product.name}</span>
                      <span className="text-body-sm text-muted-foreground">{product.brand}</span>
                    </div>
                    <span className="text-body-md">{product.price}</span>
                  </div>
                  <p className="text-body-md text-muted-foreground">{product.why}</p>
                  <a href="#" className={buttonStyles("secondary", "mt-auto")}>
                    View at {product.brand} ↗
                  </a>
                </Card>
              ))}
            </div>
          </Block>
        </Reveal>

        <Fold label={`Left out · ${leftOut.length} pieces`}>
          <ul className="flex flex-col gap-space-sm">
            {leftOut.map((item) => (
              <li key={item.piece} className="flex justify-between gap-space-md text-body-md">
                <span>{item.piece}</span>
                <span className="text-muted-foreground">{item.reason}</span>
              </li>
            ))}
          </ul>
        </Fold>
      </div>
    </Section>
  );
}

/**
 * Right panel to add pieces from the wardrobe: search, category chips and a list that loads
 * more as you scroll. Real app: the list is paged by the backend (cursor), filtered by
 * category and search; adding the chosen pieces is PUT …/collections/{c}/garments/{g} for
 * each one. Here the extra pages are simulated.
 */
function AddPiecesDrawer({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [category, setCategory] = useState<Category>("All");
  const [selected, setSelected] = useState<ReadonlyArray<string>>([]);
  const [pages, setPages] = useState(1);

  // A marker at the end of the list: when it scrolls into view, the next page "loads".
  const loadMoreRef = useCallback((node: HTMLSpanElement | null) => {
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPages((current) => Math.min(current + 1, wardrobePages));
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function toggle(id: string) {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  const items = Array.from({ length: pages }, (_, page) =>
    wardrobe.map((name, index) => ({ id: `${page}-${index}`, name, photo: photo(index + page) })),
  ).flat();

  return (
    <Drawer
      side="right"
      open={open}
      onOpenChange={onOpenChange}
      title="Add from your wardrobe"
      footer={
        <div className="flex w-full items-center justify-between gap-space-md">
          <span className="text-body-md text-muted-foreground">
            {selected.length > 0 ? `${selected.length} selected` : "Nothing selected"}
          </span>
          <Button onClick={() => onOpenChange(false)}>Add to collection</Button>
        </div>
      }
    >
      <div className="flex flex-col gap-space-md">
        <SearchField aria-label="Search your wardrobe" placeholder="Search your wardrobe" />
        <div role="group" aria-label="Category" className="flex gap-space-xs overflow-x-auto pb-space-xs">
          {categories.map((item) => (
            <Chip key={item} selected={item === category} onClick={() => setCategory(item)}>
              {item}
            </Chip>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-space-md">
          {items.map((item) => {
            const picked = selected.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={picked}
                onClick={() => toggle(item.id)}
                className="group flex flex-col gap-space-xs text-left"
              >
                <span
                  className={cn(
                    "relative block aspect-3/4 overflow-hidden rounded-lg bg-surface-container",
                    picked && "ring-2 ring-primary",
                  )}
                >
                  <img className="size-full object-cover" src={item.photo} alt={item.name} />
                  <span
                    aria-hidden
                    className={cn(
                      "absolute right-space-sm top-space-sm size-5 rounded-full border",
                      picked ? "border-primary bg-primary" : "border-border bg-background/90",
                    )}
                  />
                </span>
                <span className="text-body-sm text-foreground">{item.name}</span>
              </button>
            );
          })}
          {pages < wardrobePages ? (
            <span
              key={pages}
              ref={loadMoreRef}
              className="col-span-full py-space-lg text-center text-body-sm text-muted-foreground"
            >
              Loading more…
            </span>
          ) : null}
        </div>
      </div>
    </Drawer>
  );
}
