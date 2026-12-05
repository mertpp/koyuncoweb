// Sample data and simulated answers for the outfit builder lab.
//
// Everything here comes from the backend in the real app: the pieces are the collection's
// included garments (role + category), and the proposal, the reading and the fit score are
// backend answers. The functions at the bottom only FAKE those answers so the lab feels real;
// each one is marked "backend gap (J3 contract)". None of this logic moves to the real page.

const photo = (key: string) => `https://lh3.googleusercontent.com/aida-public/${key}`;

const PHOTOS = [
  photo(
    "AB6AXuBT3ger6SxF6IK3Q41R5Qve7wr6DK6dJX_NbNiZex0HwqGPlwgUVeTo9MwJ15Z-Eq6CEH8GxbOD6mQZTcK30APgjITkyd_E7W40Dghu2v95kT5LkMBO-4oqEuQb2hB4wlJT8TzTZkg381ERxu4LNGp6FkcuIihv4OWpc3HkCqiD_hek6ePSS89jDiNR1zol9tCLgMEYRm7nAkat9OSEpyJdC-T1pcOSoMlMGXkQPrQ",
  ),
  photo(
    "AB6AXuBjrjXm9AG_Pzy5tZ1Tw8p9ZtOkvUt7fMa2YDbQCCUY79oBl0vrC-iLVUXYLU-Fxboa1rlfi4FFp2Wm_8dUKM92FrmOH-FBjWdYnhhiOZe5L7c6Q0zOiv7u2paUboKfRpD9dbaDS_IolkNT-nMc23Z6yi_kqzu7b0L2JFJ5CZSWxBprtn3DCe6k6et992Dc6yQypnvYGT9jq6k2uYkRGtoFI78zswjODHZPXIWWiiQ",
  ),
  photo(
    "AB6AXuArDLyjK8a2DRl5cyw_J7pWYEu5-MwWpaZ0x1zYBphoJnubv1QKzPv9Qi08_2avpUGqP-uAPvYwjjNHz98dDNZY_Ege-O7nsnWzquiYWFT1Xh38UO1PYVV-LH8WfZ_w0kcU9vN_-0kgkKUeNld-HOjPgOKIq254ap4kEwax4F6lm6iycfMHDFwgCJ2MRyLCPXre_yLsPtQ5XuGF4uK4G0CQXKmlMBZN8f2kqdWhlIc",
  ),
  photo(
    "AB6AXuC4SYQcaufG5xCF1HT0lDm1KJUN9EQlkRnhmXgRTtAUrD83jEfrWMRb-q7GWXPrNUA0RL-mSu3fYVtrQKCyd_v5t2D-kk-o_eoOnu9iGFIWWFh4gs0pKtv06fPAweuwk8oKOL0OcqdNcYLfat3c4c-b7K7mLhMol5z4ZhLzkHMXS_ReGt73AUIA_98VnMEJL8gBzMCO5xJiZbPYl3oQCMwP5OOc0IWeACO16bsRg6A",
  ),
] as const;

export type SlotKey = "outer" | "top" | "bottom" | "shoes" | "extra";
export type Role = "core" | "supporting" | "tension" | "experimental";
export type Piece = {
  id: number;
  name: string;
  brand: string;
  category: SlotKey;
  role: Role;
  src: string;
};

/** Pieces of the collection. Real app: the collection's included garments. */
const RAW_PIECES: ReadonlyArray<Omit<Piece, "src">> = [
  { id: 1, name: "Bedale Waxed Jacket", brand: "Barbour", category: "outer", role: "core" },
  { id: 2, name: "Cotton Field Jacket", brand: "Nigel Cabourn", category: "outer", role: "experimental" },
  { id: 3, name: "Cream Cardigan", brand: "Lemaire", category: "outer", role: "tension" },
  { id: 4, name: "Oxford Shirt", brand: "Drake's", category: "top", role: "core" },
  { id: 5, name: "The Row Knit", brand: "The Row", category: "top", role: "supporting" },
  { id: 6, name: "Grey Tee", brand: "Sunspel", category: "top", role: "supporting" },
  { id: 7, name: "Chambray Shirt", brand: "Kapital", category: "top", role: "supporting" },
  { id: 8, name: "Fatigue Trouser", brand: "orSlow", category: "bottom", role: "core" },
  { id: 9, name: "Raw Selvedge Denim", brand: "Iron Heart", category: "bottom", role: "experimental" },
  { id: 10, name: "Boiled Wool Trouser", brand: "Margaret Howell", category: "bottom", role: "supporting" },
  { id: 11, name: "Alden 990", brand: "Alden", category: "shoes", role: "core" },
  { id: 12, name: "Loafer", brand: "J.M. Weston", category: "shoes", role: "tension" },
  { id: 13, name: "Belt", brand: "Anderson's", category: "extra", role: "supporting" },
  { id: 14, name: "Watch Cap", brand: "Hender Scheme", category: "extra", role: "supporting" },
];

export const PIECES: readonly Piece[] = RAW_PIECES.map((piece) => ({
  ...piece,
  src: PHOTOS[piece.id % PHOTOS.length] ?? PHOTOS[0],
}));

export function pieceById(id: number): Piece | undefined {
  return PIECES.find((piece) => piece.id === id);
}

export type SlotDef = {
  key: SlotKey;
  label: string;
  /** Desktop position, in % of the board (landscape layout). */
  desktop: { x: number; y: number };
  /** Mobile position, in % of the board (a vertical layout of its own). */
  mobile: { x: number; y: number };
};

export const SLOT_BY_KEY: Record<SlotKey, SlotDef> = {
  outer: { key: "outer", label: "Outer layer", desktop: { x: 27, y: 34 }, mobile: { x: 22, y: 27 } },
  top: { key: "top", label: "Top", desktop: { x: 54, y: 24 }, mobile: { x: 78, y: 27 } },
  bottom: { key: "bottom", label: "Bottom", desktop: { x: 53, y: 68 }, mobile: { x: 24, y: 79 } },
  shoes: { key: "shoes", label: "Shoes", desktop: { x: 78, y: 70 }, mobile: { x: 76, y: 79 } },
  extra: { key: "extra", label: "Accessory", desktop: { x: 79, y: 29 }, mobile: { x: 50, y: 53 } },
};

/** The five slots in board order (also the order pieces land in). */
export const SLOTS: readonly SlotDef[] = [
  SLOT_BY_KEY.outer,
  SLOT_BY_KEY.top,
  SLOT_BY_KEY.bottom,
  SLOT_BY_KEY.shoes,
  SLOT_BY_KEY.extra,
];

/**
 * Lines drawn between slots. Backend gap (J3 contract): pair compatibility; today a line only
 * says "both ends are filled".
 */
export const LINKS: ReadonlyArray<readonly [SlotKey, SlotKey]> = [
  ["outer", "top"],
  ["top", "bottom"],
  ["outer", "bottom"],
  ["bottom", "shoes"],
  ["top", "extra"],
  ["outer", "shoes"],
];

export const TABS: ReadonlyArray<{ value: SlotKey | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "outer", label: "Outer" },
  { value: "top", label: "Tops" },
  { value: "bottom", label: "Bottoms" },
  { value: "shoes", label: "Shoes" },
  { value: "extra", label: "Accessories" },
];

export const OCCASIONS = ["Office", "Weekend", "Dinner", "Travel"] as const;
export type Occasion = (typeof OCCASIONS)[number];

export type Outfit = Partial<Record<SlotKey, number>>;
type Proposal = Record<SlotKey, number>;

// Backend gap (J3 contract): the proposal comes from occasion + collection + locked pieces
// (fast answer or streamed piece by piece). Here: two fixed answers per occasion.
const PROPOSALS: Record<Occasion, Proposal> = {
  Office: { outer: 1, top: 4, bottom: 10, shoes: 11, extra: 13 },
  Weekend: { outer: 2, top: 6, bottom: 9, shoes: 11, extra: 14 },
  Dinner: { outer: 3, top: 5, bottom: 10, shoes: 12, extra: 13 },
  Travel: { outer: 1, top: 7, bottom: 8, shoes: 11, extra: 14 },
};
const ALTERNATIVES: Record<Occasion, Proposal> = {
  Office: { outer: 2, top: 5, bottom: 8, shoes: 12, extra: 14 },
  Weekend: { outer: 1, top: 7, bottom: 8, shoes: 11, extra: 13 },
  Dinner: { outer: 1, top: 4, bottom: 8, shoes: 12, extra: 14 },
  Travel: { outer: 2, top: 6, bottom: 9, shoes: 11, extra: 13 },
};

/** Backend gap (J3 contract): simulated proposal. `shuffle` 0 is the first answer. */
export function simulateProposal(occasion: Occasion, shuffle: number): Proposal {
  return shuffle % 2 === 1 ? ALTERNATIVES[occasion] : PROPOSALS[occasion];
}

export type Reading = { title: string; text: string; fit: number };

/**
 * Backend gap (J3 contract): the live reading (title, text, fit 0–5) of the current outfit.
 * This fake version only looks at the pieces' roles so the lab has something to show.
 */
export function simulateReading(outfit: Outfit): Reading {
  const pieces = Object.values(outfit)
    .map((id) => (id === undefined ? undefined : pieceById(id)))
    .filter((piece): piece is Piece => piece !== undefined);
  const count = pieces.length;
  if (count === 0) {
    return {
      title: "Start with a piece, or let Koyun start.",
      text: "Drag pieces from the right onto the board. Lock the ones you want to keep.",
      fit: 0,
    };
  }
  const fit = Math.min(5, pieces.filter((p) => p.role === "core" || p.role === "supporting").length);
  const tension = pieces.find((p) => p.role === "tension");
  if (tension) {
    return {
      title: "Reads as Quiet Utility, with a twist.",
      text: `The ${tension.name.toLowerCase()} pulls it toward smart. Keep it if tonight asks for that.`,
      fit,
    };
  }
  if (pieces.some((p) => p.role === "experimental")) {
    return {
      title: "Reads as Quiet Utility, trying something.",
      text: "One experimental piece. If you wear it and like it, Koyun will learn it belongs.",
      fit,
    };
  }
  const left = 5 - count;
  return {
    title: "Reads as Quiet Utility.",
    text:
      count < 5
        ? `${left} slot${left > 1 ? "s" : ""} left. Everything so far sits at the centre of the collection.`
        : "Honest, quiet, office-ready. Everything sits at the centre of the collection.",
    fit,
  };
}
