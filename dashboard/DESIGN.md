---
name: Varinx
description: "The Transfer Tag: every request prints as a routing tag on thermal paper, in one ink, with rush orange only when a request is re-routed or in flight."
colors:
  ground: "#e3e5e0"
  paper: "#f5f6f3"
  paper-2: "#eceee9"
  ink: "#15171a"
  ink-2: "#474b51"
  ink-3: "#656a71"
  rule: "#c6c9c3"
  rush: "#ff5b1f"
  rush-ink: "#15171a"
  ground-dark: "#141619"
  paper-dark: "#1f2226"
  paper-2-dark: "#282b30"
  ink-dark: "#eceee9"
  ink-2-dark: "#b6bbc1"
  ink-3-dark: "#8f959c"
  rule-dark: "#363a40"
  rush-dark: "#ff6a2e"
typography:
  route-code:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(40px, 17cqi, 92px)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "0"
    fontVariation: "'wdth' 62"
  display:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(48px, 5.2vw, 80px)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 64"
  headline:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(40px, 4.6vw, 66px)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 68"
  title:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1
    fontVariation: "'wdth' 72"
  wordmark:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 62"
  lede:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum' 1"
  body-compact:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum' 1"
  label:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 650
    lineHeight: 1
  stamp:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 75"
  mono:
    fontFamily: "Fragment Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
  mono-small:
    fontFamily: "Fragment Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.3
  mono-label:
    fontFamily: "Fragment Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  hole: "50%"
spacing:
  print-tight: "8px"
  print: "14px"
  copy: "22px"
  card: "24px"
  block: "48px"
  column: "64px"
  section: "112px"
  section-compact: "76px"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "46px"
  button-ink-hover:
    backgroundColor: "{colors.ink-2}"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "46px"
  button-paper-hover:
    backgroundColor: "{colors.paper-2}"
  button-in-flight:
    backgroundColor: "{colors.rush}"
    textColor: "{colors.rush-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "38px"
  stamp:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.stamp}"
    rounded: "{rounded.none}"
    padding: "0 8px"
    height: "22px"
  stamp-healthy:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  stamp-disabled:
    textColor: "{colors.ink-2}"
  meta-stamp:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.mono-small}"
    rounded: "{rounded.none}"
    padding: "3px 9px"
    height: "26px"
  meta-stamp-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.stamp}"
  client-stub:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "42px"
  client-stub-hover:
    backgroundColor: "{colors.paper-2}"
  client-stub-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "44px"
  routing-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px 26px 22px 52px"
  rush-sticker:
    backgroundColor: "{colors.rush}"
    textColor: "{colors.rush-ink}"
    rounded: "{rounded.none}"
    padding: "10px 14px 9px"
  paper-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  board-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "64px"
---

# Design System: Varinx

## Overview

**Creative North Star: "The Transfer Tag"**

Varinx owns the routing tag. On every public surface a request is printed as a tag: where it came from, what it passed through, where it landed, and which legs were skipped on the way. The world is a sorting belt seen from above. Thermal tag paper lies on a belt-grey ground, everything is printed in one ink, and the only color in the system is the rush orange a request earns when it is re-routed (Landing) or while it is in flight (Share). Condensed Archivo route codes carry the voice, Fragment Mono prints what a machine would print, and perforations, punched holes, stamps and barcodes do the work that cards, badges and gradients do elsewhere.

Density is that of a printed manifest: ruled rows, small mono labels on fields and columns, and big condensed codes for the one thing on a tag that has to be read from across a room. Structure comes from ruled lines in ink, not from boxes, fills or shadows. Health is never a color: each state has its own printed mark and always carries its word. Motion is one authored moment (the tag feeds out of the printer, its legs print line by line, the sticker slaps on) and nothing else moves on its own.

The world refuses the dark dev-tool hero with a code block and three feature cards, refuses color-coded status, and carries none of the previous identity's game character art. It covers Landing (`/`), Share (`/share/:token`), the brand mark, the favicon and the social cards. The authenticated console (`/console`) still runs its own older token set and is not yet on the Varinx world; nothing in this file describes it.

**Key Characteristics:**
- Tag paper on a belt-grey ground, one ink, and one accent that means "re-routed" or "in flight".
- Condensed, heavy, uppercase Archivo for codes, headings and stamps; normal-width Archivo for reading; Fragment Mono for print.
- Sharp corners everywhere; the only curves are punched holes.
- A small line vocabulary with fixed meanings: solid ink rule, dashed row rule, dashed perforation, dashed ink for provisional things.
- Light and dark sets for the same roles; Landing follows the OS, Share follows the console theme preference and defaults to dark.

## Colors

One ink on two papers, plus a single orange that is a signal and never decoration.

### Primary
- **Rush Orange** (#ff5b1f; dark #ff6a2e): the only accent. It appears on exactly two things: the RUSH sticker a re-routed request earns on its tag (Landing and the social card), and a Share button while its request is in flight (a model test, a key being issued). Text on it is always Rush Ink (#15171a), which stays dark in both themes and holds about 5.9:1 on the orange.

### Neutral
- **Belt Grey** (#e3e5e0; dark #141619): the page itself, the sticky header and Share's top bar, and what shows through a punched hole. It is also the document `theme-color`.
- **Thermal Tag Paper** (#f5f6f3; dark #1f2226): every object that lies on the belt: the routing tag, the route manifest, the receipt, ruled-board cells, Share's paper cards, paper buttons, inputs, toasts and dialogs.
- **Worn Paper** (#eceee9; dark #282b30): hover on paper controls and the read-only code field behind the base URL. A shade of the paper, never a separate surface level.
- **Print Ink** (#15171a; dark #eceee9): all headings and codes, every structural rule, primary buttons, selected states, the healthy stamp, filled quota bars, sparklines and barcodes, the brand mark.
- **Faded Ink** (#474b51; dark #b6bbc1): running text, ledes, descriptions, notes, nav links at rest, and the hover fill of ink buttons.
- **Ghost Ink** (#656a71; dark #8f959c): mono field labels, column heads, ordinals (01, 02), the `$` prompt, the disabled stamp's border. Set on paper (about 5.1:1 in light).
- **Perforation Grey** (#c6c9c3; dark #363a40): dashed row separators, perforations and tear lines, quota tick marks, empty sparkline bars. Never text.

### Named Rules
**The Rush Rule.** Rush orange appears only on a request that was re-routed or is in flight. It never marks a link, a hover, a focus ring, a heading, the brand mark or the main call to action. If nothing is being re-routed or sent, the screen carries no orange at all.

**The One Ink Rule.** Everything printed is printed in the ink or one of its two fades. Emphasis, selection and success are shown by inverting to ink fill with paper text, never by introducing a hue.

**The Same Roles Rule.** Dark mode swaps values, not roles: the belt and paper go dark, the ink goes light, rush lifts to #ff6a2e and Rush Ink stays dark. Landing follows `prefers-color-scheme`; Share follows the `console-theme` preference (light, dark, system) and defaults to dark.

## Typography

**Display Font:** Archivo on its width axis, 62% to 75% (with Segoe UI, system-ui)
**Body Font:** Archivo at normal width
**Label/Mono Font:** Fragment Mono (with ui-monospace, Cascadia Mono, Consolas)

Both faces load from Google Fonts only on the public surfaces (`src/shared/brand-fonts.ts`); the social-card sources import the same pair. The build sets width with `font-stretch`, which drives Archivo's `wdth` axis.

**Character:** One grotesque doing two jobs. Squeezed to 62–75% width, set heavy and uppercase, it becomes the stencilled code on a baggage tag; at normal width it reads as calm product prose. Fragment Mono is the thermal printer. Numerals are tabular on both surfaces.

### Hierarchy
- **Route Code** (900, 62% width, clamp(40px, 17cqi, 92px) sized to the tag's own width, line-height 0.86, uppercase): the three-letter codes on the tag (CLC, VRX, ANT); 44px on the stub, 30px on the ruled board, 32px on the RUSH sticker. Three letters, never a word.
- **Wordmark** (900, 62% width, 30px; 27px on Share, 20px in the footer, letter-spacing 0.01em, uppercase): VARINX beside the mark.
- **Display** (900, 64% width, clamp(48px, 5.2vw, 80px), line-height 0.9, uppercase, balanced): the page's one headline. The Landing hero sets one claim per line; Share prints the link's name at clamp(40px, 6vw, 72px); the closing band runs at 62% width, clamp(48px, 6.4vw, 96px).
- **Headline** (800, 68% width, clamp(40px, 4.6vw, 66px), line-height 0.94, uppercase): Landing section heads; Share's "Allowed models" at 30px.
- **Title** (800, 72–75% width, 20–28px, line-height 1, uppercase): sub-sections, hop names, notes and stats titles, provider groups.
- **Lede** (400, 19px, line-height 1.5, max 34ch): the sentence under the hero headline.
- **Body** (400, 17px, line-height 1.6, 46–62ch, Faded Ink): Landing section copy.
- **Body Compact** (400, 15px, line-height 1.5): Share prose, stamp meanings, board names, manifest descriptions; 13–14px for notes printed inside a tag.
- **Label** (650, 15px, line-height 1, sentence case): button and control labels; 14px in the header, 13px on Share's compact buttons.
- **Stamp** (800, 75% width, 12px, letter-spacing 0.06em, uppercase): health stamps, the ink meta stamp (ENROLLMENT LINK), test result marks.
- **Mono** (Fragment Mono 400, 15px, line-height 1.4): routes, URLs, commands, keys, the name input; 14px on a tag's legs.
- **Mono Small** (Fragment Mono 400, 12px): meta stamps (expiry, RPM, concurrency), ordinals, figures, client chips, limits.
- **Mono Label** (Fragment Mono 400, 11px, letter-spacing 0.08em, uppercase, Ghost Ink): field labels (FROM, VIA, TO, BASE URL), column heads, quota row names, stat tile labels.

### Named Rules
**The Narrower-When-Louder Rule.** Width tracks size: route codes and the wordmark at 62%, display at 64%, headlines at 68%, titles at 72%, stamps at 75%, running text at 100%. Condensed caps never run longer than a headline, and prose is never condensed or uppercase.

**The Printer Rule.** Fragment Mono sets what a machine prints: routes, URLs, keys, commands, counts, timestamps, ordinals, and field and column labels. Headlines and prose are Archivo.

**The Label-Not-Kicker Rule.** A mono label names the field, column, value or panel it sits on (FROM, BASE URL, LIFETIME, YOUR API KEY), and an ordinal numbers a leg or hop in a real sequence (01, 02). Neither ever sits above a section heading as an eyebrow or kicker; section headings stand on their own.

## Layout

**Landing** runs in one shell, `min(1180px, 100% - 40px)`. The hero is two columns (0.9fr copy, 1.1fr tag) at a 56px gap, vertically centred, 64px above and 88px below. Each later section has 112px of vertical padding (76px at 720px and below) and a 1.5px ink rule across its top edge; that rule is how sections are divided. The only full-bleed band is the closing ink band. Two-column sections use 0.8fr/1.2fr or 1fr/1fr at a 64px gap. Text holds a measure: lede 34ch, section copy 46ch, longer ledes 60–62ch.

**Share** is a single column, `min(1000px, 100%)`, with 24px side padding. Paper objects stack at a 20px gap and pad 24px inside. The claim tag is one paper object split by perforations: the link's name, stamps and quota on top; base URL and key side by side below (1.1fr/1fr).

**Header and top bar** are 64px tall on Belt Grey with a 1.5px ink rule under them; the Landing header is sticky.

**Spacing rhythm** (observed in the build, not declared as custom properties): 8px between chips and stamps in a row, 14px inside printed rows, 22px from a heading to its copy, 24px card padding, 48px from a section's copy to its board, 64px between columns, 112px between sections.

**Responsive.** At 1020px and below every two-column grid collapses to one column at a 48px gap, health stamps go two-up, hop tickets go two-up. At 720px and below the nav links hide (the wordmark and Open console stay), the tag's stub tears off below the body instead of beside it, the tag notch tightens to 22px, hop tickets lose their chevron cut and stack, the ruled board goes two-up and drops its logos, the manifest drops its head row, and Share's credentials stack with the perforation turning horizontal. At 480px and below Share compacts: 12px side padding, 14px gaps, 18px card padding, the endpoint field stacks.

## Elevation & Depth

Depth is physical and shallow: paper lying on a belt. A paper object resting on the ground casts one soft shadow; content printed inside a paper object casts none, and inside a tag separation is a rule or a perforation. The notched tag cannot hold a box-shadow under its clip-path, so the Landing tag casts through a drop-shadow on its wrapper. The RUSH sticker is the one object slapped on top of the tag, so it alone carries a small shadow of its own and a -6° tilt. Punched holes read as cut through the paper because the ground shows through with a small inset shade. Dark mode deepens the shadow rather than lightening surfaces.

### Shadow Vocabulary
- **Tag on belt** (`box-shadow: 0 1px 0 rgba(21, 23, 26, 0.06), 0 14px 30px -18px rgba(21, 23, 26, 0.35)`; dark `0 1px 0 rgba(0, 0, 0, 0.4), 0 18px 36px -20px rgba(0, 0, 0, 0.8)`): the route manifest and Share's paper cards resting on the ground (`--vx-shadow-tag`).
- **Punched hole** (`box-shadow: inset 0 1.5px 2px rgba(21, 23, 26, 0.35)`): the hole in the routing tag and in Share's claim tag.

### Named Rules
**The Paper-On-Belt Rule.** Only a loose object casts a shadow: a tag or card lying on the ground, or the sticker slapped onto a tag. Anything printed inside a paper object stays flat (Share removes the card shadow inside the claim tag).

## Shapes

Every corner is sharp (0px): buttons, inputs, stamps, toasts, dialogs and cards. Share forces the console primitives' radius tokens to 0. The only curves are punched holes (circles, 18px; 15px on small screens).

Silhouettes come from cutting the paper:
- **Tag notch.** The hole end of a tag is chamfered on both corners (30px; 22px on small screens), the same silhouette the brand mark uses. Used on the routing tag and Share's claim tag.
- **Perforation.** A 2px dashed Perforation Grey line where a tag tears: body from stub, claim from credentials, endpoint from key.
- **Torn receipt.** The self-host receipt has 18px zigzag teeth top and bottom.
- **Chevron hop.** Hop tickets are cut as arrows pointing at the next hop (18px point, the first ticket square at its left edge); on small screens they are plain rectangles.

Lines carry fixed meanings:
- **1.5px solid ink:** structure. Header and section rules, a tag's head and legs, board edges, every control and stamp border.
- **1px dashed Perforation Grey:** a row inside a printed object (tag legs, manifest rows, receipt lines, stats rows, stamp columns).
- **2px dashed Perforation Grey:** a tear line.
- **1.5px dashed ink:** something provisional or switchable (the cooling stamp, an unknown client, the unit toggle, a warning). A toggle goes solid on hover.

### Named Rules
**The Sharp Paper Rule.** Nothing is rounded except a punched hole. A radius anywhere else means the element is not from this world.

## Components

### Buttons
Square and printed: a 1.5px ink border on every variant.
- **Shape:** sharp corners (0px), 46px tall on Landing (40px in the header), 38px on Share (34px compact).
- **Ink (primary):** ink fill, paper text, Label type, 0 20px padding. "Open console" and Share's primary actions.
- **Paper (secondary):** paper fill, ink text and border. "View source", Copy.
- **On an ink band:** a paper fill with a paper border, or transparent with a paper border and paper text (the closing band).
- **Hover / Focus / Active:** ink fills to Faded Ink (border follows); paper fills to Worn Paper. Focus is a 2px ink outline at a 3px offset. Press nudges the button down 1px (120ms). Fills change over 160ms on the ease-out curve.
- **In flight (Share):** a button whose request is running (`aria-busy`) turns rush orange with Rush Ink text at full opacity, beside its spinner. The only orange control in the system.
- **Text link:** ink, 650 weight, always underlined (1.5px, 6px offset), with a trailing arrow when it leaves the site.

### Chips
- **Client stubs (Landing):** a radio group of paper stubs under the tag, 42px, 1.5px ink border, an 18px client logo and its name. Choosing one reprints the tag. Selected: ink fill, paper text, the logo on a paper patch so it stays legible.
- **Meta stamps (Share):** Mono Small in a 1.5px ink border, 26px: expiry, RPM, concurrency, recipients. The link's kind is the one ink-filled stamp, set in Stamp type. The unit toggle is the dashed variant.
- **View switch:** a segmented strip in one 1.5px ink frame, cells divided by ink rules, Mono Small uppercase; the selected cell is ink-filled.
- **Client chips (stats):** Mono Small in an ink border; unknown clients dashed and in Ghost Ink.

### Cards / Containers
- **Corner Style:** sharp (0px).
- **Background:** Thermal Tag Paper on Belt Grey; the paper's edge against the ground is the border.
- **Shadow Strategy:** Tag on belt for objects lying on the ground only (see Elevation & Depth).
- **Border:** none on resting paper; floating paper (toasts, the owner dialog) takes a 1.5px ink border.
- **Internal Padding:** 24px on Share (18px on small screens); printed rows at 14px 22px.

### Inputs / Fields
- **Style:** 44px, paper fill, 1.5px ink border, sharp corners, Mono at 15px, 0 12px padding. A read-only value (the base URL) prints in a Worn Paper field with the same border and wraps only after a slash; a secret that was just issued prints inverted, as an ink block with paper text.
- **Focus:** 2px ink outline at a 2px offset.
- **Warning:** a dashed ink box with ink text, no color.

### Navigation
- **Landing header:** sticky, 64px, Belt Grey over a 1.5px ink rule. Wordmark left; anchor links right in Faded Ink (15px, 550) that turn ink with a 1.5px underline at a 6px offset on hover; then the ink Open console button. At 720px and below the links hide.
- **Share top bar:** the same ground and rule over a 1000px column; wordmark left; square 36px icon buttons and a Home link button on paper with ink borders.

### Routing Tag (signature)
The brand's own object and Landing's protagonist. A paper tag with the notched hole end and a punched hole, split by a perforation into a body and a 116px claim stub. The body prints a mono head strip ("Varinx transfer", "Example route") over a 1.5px ink rule; the route as three Route Codes, FROM, VIA and TO, with names under them; the protocol line (an inverted POST block and the mono path); the legs as numbered rows (ordinal, target, health stamp, note); and a barcode derived from the route, so each tag prints its own. The stub reprints the destination code over a tall barcode. When a request needed more than one leg, a rush-orange RUSH / RE-ROUTED sticker is slapped across the body at -6°. Share's claim tag uses the same paper, notch and hole for the link's name, quota and credentials, and the social cards print the same tag.

**The One Moment Rule.** The tag is the only thing that animates on its own: it feeds out of the printer (720ms clip reveal and a 14px drop), its legs print 360ms each from 420ms in, 260ms apart, and the sticker slaps on 180ms after the last leg (320ms, from 1.4× and -18°). Choosing another client reprints it. Under `prefers-reduced-motion` all three are off.

### Health Stamps (signature)
Five states, each a printed mark plus its word, in Stamp type inside a 22px box with a 1.5px ink border:
- **Healthy:** solid ink fill, paper text.
- **Cooldown:** a diagonal hatch (ink at 22%, -45°).
- **Cooling:** a dashed border.
- **Exhausted:** the word struck through (1.5px).
- **Disabled:** a dimmed Ghost Ink border and Faded Ink text.

### Ruled Board
Destinations on Landing and allowed models on Share print as a ruled grid, not as cards: paper cells, a 1.5px ink rule on the board's top and left, and on every cell's right and bottom. Landing cells carry a Route Code, a logo and a name at 64px; Share cells carry the model id in mono, capability icons, limits and actions.

**The Ruled Board Rule.** Every cell draws its own right and bottom rule, so a short last row ends cleanly instead of exposing a filled gap. Items inside a card print as a board; cards never nest inside cards.

### Quota Track
A 14px ink-bordered track with tick marks every 10% in Perforation Grey; usage fills solid ink. An unlimited allowance prints as a hatch instead of a fill. Figures sit beside it in mono (used in ink, limit in Faded Ink).

### Brand Mark
A punched routing tag (chamfered hole end, round hole) carrying a converging V: many lines in, one route out. Two paths only: the tag filled in ink and the V stroked in paper (7.5 on a 64 grid, mitred joins). Inline it takes ink from `currentColor` and paper from `--vx-mark-paper`. `public/varinx-mark.svg` is the master; `public/favicon.svg` swaps to the dark pair under `prefers-color-scheme: dark`. The lockup is the mark beside VARINX in Wordmark type, 10px apart. The social cards (1200×630, sources in `brand/`, rendered to `public/og-varinx.png` and `public/og-varinx-share.png`) reuse the tag, the sticker and the same tokens.

## Do's and Don'ts

### Do:
- **Do** print a request as a tag: Route Codes FROM, VIA, TO; numbered legs; a stamp per leg; a barcode; a stub.
- **Do** keep rush orange (#ff5b1f, #ff6a2e in dark) for a re-routed request or a request in flight, with Rush Ink (#15171a) text on it.
- **Do** give every health state its printed mark and its word: solid (healthy), hatched (cooldown), dashed border (cooling), struck through (exhausted), dimmed border (disabled).
- **Do** divide with lines that mean something: 1.5px solid ink for structure, 1px dashed Perforation Grey for rows, 2px dashed Perforation Grey for tears.
- **Do** print a grid of items as a ruled board whose cells each draw their own right and bottom rule.
- **Do** keep every corner sharp and round only the punched holes.
- **Do** show selection and emphasis by inverting to ink fill and paper text.
- **Do** keep focus visible as a 2px ink outline at a 3px offset.
- **Do** switch the feed-and-print moment off under `prefers-reduced-motion`.

### Don't:
- **Don't** use rush orange on links, hovers, focus rings, headings, the brand mark or the main call to action.
- **Don't** show a health state by hue alone, or add green, amber or red status colors.
- **Don't** round corners, use pill shapes, or soften stamps.
- **Don't** shadow anything printed inside a paper object, or nest cards inside a card.
- **Don't** put an eyebrow, kicker or section number above a section heading; mono labels name fields, columns and panels, and ordinals number legs and hops.
- **Don't** set prose in condensed caps, or headlines in Fragment Mono.
- **Don't** build a dark dev-tool hero with a code block and three feature cards.
- **Don't** add a second authored animation (ambient loops, scroll reveals); state changes stay at 120–180ms.
- **Don't** bring back the previous identity's game character art or mascot.
