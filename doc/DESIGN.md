---

name: KoyunCo Editorial Archive
colors:
surface: '#fbf9f5'
surface-dim: '#dbdad6'
surface-bright: '#fbf9f5'
surface-container-lowest: '#ffffff'
surface-container-low: '#f5f3ef'
surface-container: '#efeeea'
surface-container-high: '#eae8e4'
surface-container-highest: '#e4e2de'
on-surface: '#1b1c1a'
on-surface-variant: '#434842'
inverse-surface: '#30312e'
inverse-on-surface: '#f2f0ed'
outline: '#747871'
outline-variant: '#c3c8c0'
surface-tint: '#506350'
primary: '#172819'
on-primary: '#ffffff'
primary-container: '#2c3e2d'
on-primary-container: '#94a993'
inverse-primary: '#b7ccb5'
secondary: '#5c5f5a'
on-secondary: '#ffffff'
secondary-container: '#dee0d9'
on-secondary-container: '#60645e'
tertiary: '#26241e'
on-tertiary: '#ffffff'
tertiary-container: '#3c3933'
on-tertiary-container: '#a7a29a'
error: '#ba1a1a'
on-error: '#ffffff'
error-container: '#ffdad6'
on-error-container: '#93000a'
primary-fixed: '#d3e8d0'
primary-fixed-dim: '#b7ccb5'
on-primary-fixed: '#0e1f10'
on-primary-fixed-variant: '#394b39'
secondary-fixed: '#e1e3dc'
secondary-fixed-dim: '#c5c7c0'
on-secondary-fixed: '#191c18'
on-secondary-fixed-variant: '#444842'
tertiary-fixed: '#e8e2d9'
tertiary-fixed-dim: '#cbc6bd'
on-tertiary-fixed: '#1d1b16'
on-tertiary-fixed-variant: '#494640'
background: '#fbf9f5'
on-background: '#1b1c1a'
surface-variant: '#e4e2de'
typography:
headline-xl:
fontFamily: Newsreader
fontSize: 48px
fontWeight: '400'
lineHeight: 56px
letterSpacing: -0.02em
headline-xl-mobile:
fontFamily: Newsreader
fontSize: 32px
fontWeight: '400'
lineHeight: 40px
letterSpacing: -0.01em
headline-lg:
fontFamily: Newsreader
fontSize: 36px
fontWeight: '400'
lineHeight: 44px
letterSpacing: -0.015em
headline-lg-mobile:
fontFamily: Newsreader
fontSize: 26px
fontWeight: '400'
lineHeight: 34px
letterSpacing: -0.01em
headline-md:
fontFamily: Newsreader
fontSize: 24px
fontWeight: '400'
lineHeight: 32px
letterSpacing: -0.01em
headline-sm:
fontFamily: Newsreader
fontSize: 20px
fontWeight: '500'
lineHeight: 28px
body-lg:
fontFamily: Geist
fontSize: 16px
fontWeight: '400'
lineHeight: 26px
letterSpacing: -0.005em
body-md:
fontFamily: Geist
fontSize: 14px
fontWeight: '400'
lineHeight: 22px
body-sm:
fontFamily: Geist
fontSize: 12px
fontWeight: '400'
lineHeight: 18px
label-md:
fontFamily: Geist
fontSize: 13px
fontWeight: '500'
lineHeight: 18px
letterSpacing: 0.01em
label-sm:
fontFamily: Geist
fontSize: 11px
fontWeight: '500'
lineHeight: 16px
letterSpacing: 0.02em
tech-data-md:
fontFamily: JetBrains Mono
fontSize: 12px
fontWeight: '400'
lineHeight: 16px
letterSpacing: 0.04em
tech-data-sm:
fontFamily: JetBrains Mono
fontSize: 10px
fontWeight: '400'
lineHeight: 14px
letterSpacing: 0.05em
rounded:
sm: 0.25rem
DEFAULT: 0.5rem
md: 0.75rem
lg: 1rem
xl: 1.5rem
full: 9999px
spacing:
gutter: 1.5rem
gutter-mobile: 0.75rem
margin: 3rem
margin-mobile: 1.25rem
margin-tablet: 2rem
space-xs: 0.25rem
space-sm: 0.5rem
space-md: 1rem
space-lg: 1.5rem
space-xl: 2.5rem
## Decisiones de KoyunCo (prevalecen sobre el resto de este documento)

Acordadas el 2026-11-25. La cabecera de arriba es la exportación de Stitch, que usa los nombres
de Material 3. **Donde el texto de abajo contradiga esta sección, manda esta sección.**

### Nombres de color: Stitch → nuestros tokens (`src/app/globals.css`)

| Stitch (Material 3) | Valor | Token nuestro | Uso |
| --- | --- | --- | --- |
| `primary-container` | `#2C3E2D` | `primary` | **Color de marca**: botones primarios, chips activos, bloques curatoriales |
| `primary` | `#172819` | `primary-deep` | **Tinta**: títulos en Newsreader, iconos en reposo, bordes con peso |

En modo oscuro los títulos van en `foreground` (`#F2F0EA`): `#172819` no se ve sobre `#111311`.
Al reimportar de Stitch, se traduce con esta tabla; no se copian los valores tal cual.

### Radios: poco redondeo, base 8px

Escala **estándar de Tailwind** (no se redefine en `globals.css`):

| Elemento | Radio | Clase |
| --- | --- | --- |
| Checkbox, badge pequeño, etiqueta sobre imagen | 4px | `rounded-sm` |
| Paneles internos, fichas técnicas, campos de formulario | 6px | `rounded-md` |
| Tarjetas, botones, imágenes, contenedores (**base**) | 8px | `rounded-lg` |
| Solo modales y popovers grandes | 12px | `rounded-xl` |
| Solo chips de filtro y píldoras de estado | 9999px | `rounded-full` |

`rounded-2xl` y superiores **no se usan**. Los botones **no** son píldoras (esto corrige
"Shapes" y "Buttons" más abajo, que pedían 16–24px en tarjetas y botones en píldora).

### Tamaño display: `headline-2xl` (añadido)

`text-headline-2xl`: Newsreader 60px / 68px, -0.025em; en móvil 48px / 56px. **Solo en la
landing, como mucho 2–3 por página** (cabecera principal, "The Sanctuary…", llamada final).
Dentro de la app el máximo es `headline-xl`.

### Detail page language (agreed 2026-12-05, from the garment lab)

Reference: `/design/garment`. These rules apply to every detail page (garment, collection,
outfit) unless a later decision says otherwise.

- **Story order.** What the thing is (product sheet: photo sticky on the left 5/12, sheet on
  the right) → how it fits the wardrobe (Usage) → what it says about you (Identity, ending in
  directions). The full technical analysis closes the page, folded.
- **Two heading levels.** Chapter = `SectionHeader` (eyebrow + `headline-xl` + italic
  description). Block = `Block` (eyebrow + `headline-md` + plain muted text). Nothing in between.
- **One cover moment per page, at most.** `text-headline-9xl` (Newsreader 300, 160/128/72px)
  is off-scale on purpose: today only the identity verdict ("Very you.") uses it.
- **Editorial side column.** A `Block` puts its text in a 3/12 side column only when the text
  is real reasoning (two or three sentences on *why*, naming the user's own pieces). A single
  line goes on top (`layout="stacked"`). Two short blocks may share a row on desktop.
- **Separate with space, not lines.** Blocks are separated by space (`gap-16`, `lg:gap-20`),
  as on the landing. Hairlines stay only inside lists (spec rows, glance rows, collections,
  style fit) and around the folded technical analysis.
- **One green accent per page.** A single `bg-primary` card (the garment's weight: "Hard to
  replace."); its light variant `bg-primary-fixed` means the opposite ("Easy to replace.").
- **Fonts.** Newsreader only in headings. Body text, item names, prices and small meta in
  Geist (`text-body-*`). JetBrains Mono (`text-tech-*`) only in tags and image badges.
- **One white card at the top.** "At a glance" (`Card elevated`) is an index of the chapters:
  short facts with an arrow, never the chapter sentences repeated.
- **Partner products are always labelled** ("Partner" `ImageBadge`, top-right), and the
  section says "Partner pieces are marked".
- **Quiet motion.** Blocks fade and lift once as they enter the screen; the season strip grows
  month by month; the network map draws rings, then lines, then pieces. Never on reduced
  motion. Today this is the lab's local `Reveal`; it becomes a shared piece when a second
  page needs it.

### Guided flow language (agreed 2026-12-06, from the garment-new lab)

Reference: `/design/garment-new`; real screen: `GarmentSetup`. Applies to short guided flows
that create something (add a garment today).

- **One page with chapters, no card.** The flow is not boxed in a centred card: structure lives
  outside cards. Chapter one is the input (photos); chapter two is the result (the sheet),
  shown dimmed until it can be filled. The user sees the whole flow at once.
- **`StepHeader` stays** on top for the step ("Step 2 of 3 · Analysis" and its bars). No
  numbered eyebrows.
- **The sheet is rows, not a form.** Details are `Field layout="row"` with `bare` controls:
  label on the left, a hairline per row, the value in `body-lg`, like the sheet on the garment
  page. The same sheet is used to create and to edit.
- **The analysis is quiet.** While it is pending the rows pulse; nothing pretends to read
  field by field, because the backend returns the whole garment at once.
- **User photos stay framed.** 3:4 frames with the 8px radius, never full bleed: phone photos
  do not survive full screen.
- **No sticky action bar.** The actions close the page.

### Cómo se aplica

Las páginas no fijan tamaños, márgenes ni colores: componen piezas de
`src/shared/components/koyun/` que los llevan dentro, y la tipografía se usa por token
(`text-headline-xl`, `text-body-md`, `text-label-sm`, `text-tech-sm`…). Catálogo visual de
todas las piezas: ruta `/design`.

`/design` es el **inventario del lenguaje visual**. Sus secciones existentes (tipografía,
color, radios, espaciado) no se reorganizan ni se rediseñan; solo se **añaden** entradas
cuando nace un token o una pieza nueva. Piezas de maquetación (`src/shared/components/koyun/layout.tsx`):
`Page`, `Container`, `Section` (`tone`: `default` | `muted`), `SectionHeader` (`size`:
`default` | `display`, `align`, `as`), `Block` (`layout`: `side` | `stacked`), `Eyebrow`.
Piezas de contenido (`button.tsx`, `card.tsx`): `Button` / `buttonStyles()` (`primary` |
`secondary` | `link`), `Card` (`tone`: `default` | `page` | `muted`; `elevated`), `ImageBadge`,
`SpecRow`, `SpecGrid` (2–4 datos), `GarmentCard` (foto 3:4). Guía de uso: `doc/design-system.md` (paso 0.5b).

Brand & Style
The design system establishes a tranquil, disciplined, and tactile environment tailored for dedicated garment collectors and mindful wardrobe curators. Blending the fluid, high-utility organizational clarity of Apple Photos with the restrained typography of continental European independent publishing (such as Apartamento or Holiday) and the understated poise of heritage luxury houses (like Lemaire or Margaret Howell), the interface steps back to let garments take precedence.
The visual direction centers on Quiet Luxury Minimalism with editorial structure:
Image-First Primacy: High-fidelity imagery acts as the primary color and texture engine. The interface relies on warm, paper-adjacent neutrals that harmonize with natural fibers (wool, washed silk, raw denim, vegetal leather) rather than clinical digital grays.
Utilitarian Editorial Rhythm: Layouts balance generous, gallery-grade white space with disciplined, mono-spaced garment spec matrices. The tone balances scholarly curation with functional morning outfit decisions.
Unobtrusive Precision: Interactions are quiet, using fluid micro-transitions, crisp hairline boundaries, and muted contrasts rather than aggressive calls-to-action.
Colors
The palette is rooted in botanical tones, unbleached textiles, and deep graphite. Light mode evokes sun-bleached linen and warm limestone, while dark mode shifts to deep forest charcoal and aged parchment.
Light Palette (Default)
Primary Accent (`#2C3E2D`): Deep botanical loden green. Applied selectively to primary commitments, active curation states, and delicate brand marks.
Secondary / Supporting Neutral (`#6B6E68`): Olive-stone gray. Used for metadata labels, secondary actions, and supporting body copy.
Border / Structural Lines (`#E7E1D8`): Hairline warm stone. Serves as crisp structural borders, card separators, and dividers without creating visual heaviness.
Canvas / Background (`#FBF9F5`): Warm alabaster linen. Softens the screen glow, grounding clothing photography in a warm gallery space.
Surface (`#FFFFFF`): Pure ivory white. Reserved for elevated cards, active modals, contextual sheets, and overlay badges.
Text Primary (`#1C1E1D`): Soft charcoal noir. Ensures high legibility with softer contrast than harsh pure black.
Dark Palette
Canvas / Background (`#111311`): Deep forest-tinted charcoal.
Surface (`#1A1C1A`): Elevated dark olive stone.
Border (`#2A2E2A`): Subtle deep hairline border.
Primary Accent (`#5A765D`): Sage moss. Provides luminous yet natural contrast against dark grounds.
Text Primary (`#F2F0EA`): Soft parchment.
Text Muted (`#B3B0A6`): Muted ecru for secondary metadata and technical details.
Typography
Typography establishes an intentional tension between classical editorial literature and functional data archiving:
Editorial Headings (Newsreader): Used for item names, collection titles, view intros, and editorial narratives. Set with generous line heights and slight negative tracking at scale to mimic printed monograph typography. Italic variations should be applied sparingly to designer attributions, provenance notes, and season titles (e.g., Autumn/Winter 1998).
Interface & Controls (Geist): Handles everyday actions, form fields, tab bars, filter dialogues, and descriptive notes. Neutral, precise, and unobtrusive.
Technical Specifications & Ledger Data (JetBrains Mono): Formatted in uppercase or small tabular blocks for fiber ratios, care codes, production years, SKU tags, dry weight, and acquisition values.
Layout & Spacing
The layout balances fluid gallery presentation with fixed-width editorial constraints:
Wardrobe Grid System: Follows a fluid 12-column foundation on desktop screens with a max content envelope of `1440px`. Mobile viewports compress into a 2-column or 3-column micro-grid with `0.75rem` gutters for rapid photo scanning.
Editorial Centering: Spec sheets and garment creation forms use an asymmetrical 8-column center track (`720px` to `840px`), leaving wide borders for metadata callouts and provenance sidebars.
Spacing Rhythm: All macro layout choices adopt a 4px/8px baseline rhythm. Generous vertical padding (`space-xl` and above) surrounds media elements, preventing visual clutter when displaying varied garment textures and colors.
Elevation & Depth
Visual hierarchy relies on structural planes and diffused light rather than multi-layered dropshadows:
Hairline Framing: Depth is defined by crisp, 1px perimeter borders (`#E7E1D8` in light mode, `#2A2E2A` in dark mode). Surfaces sit quietly adjacent to each other without harsh raised bevels.
Micro-Elevation Cast: Elevated elements like modal sheets, dropdown palettes, and quick-filter pills use subtle, diffused shadows with warm undertones:
Light Mode: `0 2px 8px -2px rgba(28, 30, 29, 0.04), 0 12px 24px -4px rgba(28, 30, 29, 0.06)`
Dark Mode: `0 4px 16px -2px rgba(0, 0, 0, 0.4)`
Atmospheric Glass Overlays: Garment category floating filters, Apple Photos-style bottom action bars, and image badges use a translucent surface blur (`backdrop-filter: blur(16px)` on `rgba(251, 249, 245, 0.85)` in light, and `rgba(26, 28, 26, 0.85)` in dark) surrounded by a hairline perimeter border.
Shapes
The design uses a refined balance of structured rectilinear frames and soft, approachable curves:
Garment Cards & Image Frames: `rounded-lg` (1rem / 16px) to `rounded-xl` (1.5rem / 24px). Softened corners prevent sharp geometric boundaries from clashing with the natural drape of photographed fabrics.
Buttons, Pill Selectors & Badges: Fully rounded pill silhouettes (`9999px`) provide clear tactile cues for touch interactions and navigation controls.
Data Tables & Spec Containers: Inner panels and technical specification cards use `rounded-md` (0.5rem / 8px) with hairline divider lines for tabular data.
Components
Buttons & Interactive Triggers
Primary Action: Solid loden green (`#2C3E2D`) with ivory typography (`#FBF9F5`). Pill-shaped, with vertical padding of `0.625rem` and horizontal padding of `1.25rem`. Smooth opacity shift (`90%`) on hover.
Secondary / Ghost Action: Alabaster background with a 1px hairline border (`#E7E1D8`) and charcoal text (`#1C1E1D`). Transitions to subtle surface fill (`#FFFFFF`) on interaction.
Tertiary / Link Buttons: Geist label weight, underlined by a 1px stone rule with an offset of 3px, eliminating traditional pill containers for editorial flow.
Filter Chips & Segmented Controls
Apple Photos-inspired pill chips set at `32px` height. Inactive chips use a transparent fill with a hairline border and muted gray text. Active chips invert to solid charcoal (`#1C1E1D`) or botanical green (`#2C3E2D`) with crisp white text.
Garment Cards (Gallery Grid)
Soft rounded containers (`rounded-xl`) framing 3:4 portrait product photography.
Border overlay: a subtle, inset 1px hairline ring with an opacity of 6% to keep pure white or off-white garments separated from linen backgrounds.
Minimal caption layout: garment title in Newsreader Serif, brand and season in small Geist, and production year or archive code in JetBrains Mono at the top right.
Input Fields & Selectors
Flat ivory surfaces with hairline stone borders. No heavy box shadows on focus; instead, an active border transition to deep loden green (`#2C3E2D`) paired with a faint 1px ring tint.
Monospace input fields for technical specs (weight, composition percentages, sizing dimensions, care instructions).
Form Controls (Checkboxes & Radios)
Checkboxes feature rounded corners (`rounded-sm`), switching from an empty hairline container to a solid loden fill with a clean micro checkmark.
Radio buttons feature concentric pill styling, highlighting the selected state with a center dot.
Specialized Component: Archive Spec Sheet
A two-column technical data component for garment inspection screens.
Left column displays multi-angle archival imagery with synchronized zoom.
Right column provides an index-card specification list: fiber composition, care symbols, acquisition date, cost-per-wear metrics, and custom tailoring logs rendered in structured monospace grids.
