---
name: BookApp
description: Vietnamese text-story reading site; dense update list, title detail, and a calm chapter reader.
colors:
  brand-indigo: "#3d4fb3"
  indigo-deep: "#2f3d8f"
  indigo-mist: "#eceefa"
  charcoal-title: "#2e2e2e"
  graphite-text: "#4d4d4d"
  ash-muted: "#6b6b6b"
  hairline: "#e7e7e7"
  pill-grey: "#ececec"
  pill-ink: "#4f4f4f"
  star-orange: "#ff8d29"
  new-red: "#d23a3a"
  paper-white: "#ffffff"
  reader-ground: "#f4f4f4"
  reader-ink: "#2b2b2b"
  night-ground: "#141518"
  night-surface: "#1c1d22"
  night-ink: "#d4d4d8"
  night-indigo: "#aab4f0"
typography:
  display:
    fontFamily: "Mulish, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "46px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "clamp(26px, 3.4vw, 42px)"
    fontWeight: 900
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1.2
  section:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    letterSpacing: "0.01em"
  body:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  reading:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.02em"
  chip:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "11.5px"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  tag: "2px"
  cover: "3px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  chip: "10px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "56px"
components:
  button-primary:
    backgroundColor: "{colors.brand-indigo}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.indigo-deep}"
  button-outline:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.brand-indigo}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "42px"
  button-outline-hover:
    backgroundColor: "{colors.indigo-mist}"
    textColor: "{colors.indigo-deep}"
  genre-chip:
    backgroundColor: "#f1f2f6"
    textColor: "{colors.pill-ink}"
    typography: "{typography.chip}"
    rounded: "8px"
    padding: "4px 10px"
  genre-chip-hover:
    backgroundColor: "{colors.indigo-mist}"
    textColor: "{colors.indigo-deep}"
  tag-new:
    backgroundColor: "{colors.indigo-mist}"
    textColor: "{colors.indigo-deep}"
    rounded: "6px"
    padding: "1px 6px"
  input-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.charcoal-title}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "42px"
  header:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.charcoal-title}"
    height: "68px"
  reader-page:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.reader-ink}"
    typography: "{typography.reading}"
    rounded: "{rounded.md}"
    width: "68ch"
---

# Design System: BookApp

## Overview

**Creative North Star: "The Neighborhood Story Stall"**

A dense, friendly reading portal: one white header bar, a contained featured banner, your unfinished stories under "Đọc tiếp", then new chapters beside a most-read ranking. The page is built to be scanned, not admired; every row is a door straight into the newest chapter. It began from comi.mobi's listing page and was deliberately reworked away from it (header, rows, paging, footer, colour) so it reads as its own product.

Density is the point on listing and detail; the reader is the opposite, a single white page on light grey with a 68ch measure, user-set size (16 to 22px) and a dark mode. Colour lives in two places only: the indigo chrome and the generated per-story cover and banner art. Everything between is charcoal, grey, and hairlines.

Rejected: the generic card-grid comic site with hover overlays and gradient banners.

**Key Characteristics:**
- One white header: logo mark, sentence-case nav, always-visible search, login and register.
- Mulish everywhere, from the 900-weight wordmark to the reading text.
- Home: Đọc tiếp cards, then a two-column story list beside a sticky Đọc nhiều nhất ranking.
- Chapters are text links with relative times; a small indigo dot marks a new chapter.
- Photo covers (free-licence Unsplash photos with the title set over them) supply all saturated colour.
- Reader: paper page, indigo progress line.
- Site-wide light and dark themes (dark added 2026-12-17 at user request).

## Colors

Indigo for actions and the logo, a neutral grey working palette, and orange for ratings.

### Primary
- **Ink Indigo** (`brand-indigo`): logo mark, primary button, new-chapter dot, progress bars, ranking numbers 1 to 3, reading tag, reader progress line, focus ring, links on hover. Chosen so the site does not share the reference's green; white text on it is 7.08:1.
- **Indigo Deep** (`indigo-deep`): search bar band, primary hover, current-chapter text, pressed icon button.
- **Indigo Mist** (`indigo-mist`): outline-button hover and pressed state, chapter-table row hover, form notes.

### Tertiary (signals)
- **Star Orange** (`star-orange`): rating stars only; filled stars are solid, empties outlined in the same orange.
- **New Red** (`new-red`): invalid-field borders only. Field error text uses a darker #b42323 for contrast.

### Neutral
- **Charcoal Title** (`charcoal-title`): titles, headings, meta values.
- **Graphite Text** (`graphite-text`): body copy, header nav links.
- **Ash Muted** (`ash-muted`): dates, counts, meta labels, secondary notes.
- **Hairline** (`hairline`): every section rule and list divider. Input strokes use a heavier #cfcfcf; reader controls #d6d6d6.
- **Pill Grey / Pill Ink** (`pill-grey`, `pill-ink`): cover placeholder ground and chip text; genre chips use a cooler #f1f2f6 ground.
- **Paper White** (`paper-white`): page ground, reader page.
- **Reader Ground / Reader Ink** (`reader-ground`, `reader-ink`): the grey desk behind the reader page and its text colour.
- **Night set** (`night-ground`, `night-surface`, `night-ink`, `night-indigo`): the dark theme. Every colour is a CSS custom property on `:root`; `[data-theme="dark"]` on `<html>` swaps the values (bg #141518, surfaces #1c1d22, soft panels #1a1b20, fields #25262d, lines #2c2d34). In dark, `--brand` becomes night-indigo #aab4f0 so links and current states stay readable, and brand fills (primary button, badges) carry dark ink `--on-brand` #141938. The logo mark stays #3d4fb3 in both themes; the hero and covers are always dark and pin their own white ink.

Browser surfaces follow the theme: selection, caret (`caret-color: var(--brand)`), scrollbar (`--border`), native controls via `color-scheme`. Rank numbers 4+ use `--dim` (#7d8196 light, 3.5:1 on the ranking panel).

### Theme switching
A sun/moon icon button in the header (all widths) flips the theme; the reader's Sáng/Tối buttons set the same theme. The choice is saved in `localStorage['ba:theme']`; with no saved choice the site follows `prefers-color-scheme`. An inline script in each page's `<head>` sets `data-theme` before first paint, so there is no light flash.

### Named Rules
**The Indigo Accent Rule.** Indigo marks the logo, actions, current state and progress; it never floods content areas or the header. Saturated colour in content comes only from cover and banner photos.

**The Signals Stay Small Rule.** Orange is for ratings, red is for errors. Neither becomes a button, background, or decoration.

## Typography

**Display Font:** Mulish (with system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Mulish

**Character:** One rounded humanist sans carries the whole site with weight alone: 900 for the wordmark and banner titles, 600 to 800 for titles, 400 for reading. Loaded weights: 400, 600, 700, 800, 900.

### Hierarchy
- **Display** (900, 46px, 1, -0.045em): the lowercase wordmark only; 38px at 900px, 32px at 640px and in the drawer.
- **Headline** (900, clamp 26 to 42px, 1.12): featured banner titles.
- **Title** (800, 28px, 1.2): story name on the detail page; 21px on mobile. Reader chapter heading is 800 at 1.45em.
- **Section** (800, 21px, -0.015em, sentence case): listing section heads. Block heads on detail are 800 19px; sidebar and ranking heads 800 17px. No uppercase headings.
- **Body** (400, 15px, 1.55): default text; list titles 600 15px; description prose 1.75 line-height capped at 72ch.
- **Reading** (400, 18px default, 1.85): chapter text, user-adjustable 16 to 22px, 68ch measure, paragraphs indented 1.5em with 0.55em gaps.
- **Label** (700, 14.5px, sentence case): header nav. Reader settings labels stay 700 12px uppercase.
- **Chip** (700, 12px): genre chips. Chapter links in story rows are 700 13.5px text, not chips.

### Named Rules
**The Weight Not Family Rule.** Hierarchy comes from Mulish weight and size; no second typeface.

**The Tabular Dates Rule.** Dates, chapter numbers, counts, and ranking numbers use tabular numerals.

## Layout

A centred container of 1170px (`min(100% - 40px, 1170px)`, 32px gutters under 640px). Home: a contained featured banner (24px below the header, 320px tall, auto with 300px minimum on mobile), then Đọc tiếp cards (4 across, 2 at 1100px, 1 at 640px), then a grid of the story list beside a 300px ranking (260px at 1100px; the ranking drops below the list at 900px). Story rows run two per line (one at 640px) with hairline bottom rules and 18px vertical padding. Sections sit 40px apart (32px on mobile). Paging is a full-width "Xem thêm truyện" button, not page numbers.

Detail: two columns, content plus a 300px sidebar (260px under 1100px, stacked under 900px). The title head is a 220px cover beside info, meta, and actions; on mobile a 112px cover beside the title with meta and full-width actions below.

Reader: a sticky bar (56px) that hides on scroll down, over a 68ch page with fluid side padding (clamp 20 to 64px). Under 640px the page goes edge to edge and the crumb collapses.

Breakpoints: 1100px, 900px (nav moves into a right-side drawer), 640px.

## Elevation & Depth

Flat everywhere, covers included (user request, 2026-12-17): covers have no shadow, spine or tilt. Only the reader page and floating layers (dialogs, popovers, toast, back-to-top) lift. Nothing uses shadows on cards or rows, because there are no cards.

### Shadow Vocabulary
- **Reader page** (`box-shadow: 0 10px 30px -20px rgb(0 0 0 / .35)`): light mode only; removed in dark mode.
- **Popover** (`box-shadow: 0 18px 40px -18px rgb(0 0 0 / .4)`): reader settings panel.
- **Dialog** (`box-shadow: 0 24px 60px -20px rgb(0 0 0 / .45)`): auth dialog; toast uses `0 10px 30px -10px rgb(0 0 0 / .5)`. The toast is inverted in both themes (title-colour ground, page-colour text) so it always stands off the page.

### Named Rules
**The Flat Covers Rule.** Covers are flat images: no shadow, spine, page edge or tilt. Only the reader page and floating layers cast shadows; rows, chips, buttons and covers stay flat. Shadows are soft negative-spread drops, never hard offsets.

## Shapes

Small, soft corners: 3px on list covers and the 18+ badge, 4px on large covers, 6px on buttons, chapter table and reader page, 8px on nav items, header search, icon buttons, chips, dialogs and the settings panel, 10px on Đọc tiếp cards, 12px on the ranking panel, 14px on the banner. Hero arrows and back-to-top are circles. Covers are 2:3 portrait.

## Components

### Buttons
Solid, compact, confident.
- **Shape:** gently rounded (6px), 42px tall (40px in the header), 0 20px padding, 700 14px, optional 18px leading icon.
- **Primary:** indigo with white text; hover deepens to indigo deep.
- **Outline:** white with indigo border and text; hover and pressed fill with indigo mist. Also the full-width "Xem thêm truyện" button.
- **Quiet:** transparent with title-ink text; hover #f1f2f6. Header "Đăng nhập" (hidden 900 to 1100px, reachable from the register dialog tab).
- **Banner buttons:** solid is white with title ink (hover indigo mist); ghost is transparent with a 70% white border.
- **Icon button:** 40px, 8px radius, transparent; hover #f1f2f6. Mobile search toggle and menu only.

### Chips
- **Genre chips:** #f1f2f6 ground, 12px 700, 8px radius; hover indigo mist with indigo-deep text.
- **Mới tag:** indigo mist, indigo-deep 11px 800, beside new chapters in the chapter table.

### Story Row (signature)
72px cover left, then title (700 15.5px, optional indigo 18+ badge), "author · ★ 4.6" meta line, a 3-line synopsis (13.5px, clamped with an ellipsis), and one small line with the newest chapter as a link, "·", and its relative time (Hôm nay, Hôm qua, N ngày trước); when new (2 days), the time is indigo bold with an indigo dot after it. The section is titled "Mới cập nhật". Synopsis replaced the two-chapter list at user request (2026-12-17) so new readers can pick by story, not chapter count.

### Book Cover
A 5:7 box (container query units, so it scales from 52px to 220px): Unsplash photo cropped with `fit=crop&crop=entropy`, a top and bottom scrim (flat: no spine or page-edge effect, by user request), then the imprint (`BRAND.mark`) at the top and the uppercase 900 title plus tracked author at the bottom, all in white. The story's palette colour is the ground while the photo loads or if it fails (the img removes itself on error). Every story in `js/data.js` carries a `photo` id; swap in a real cover image by replacing `cover()` in `js/app.js`.

### Đọc tiếp Card
Bordered 10px card, clickable as a whole (title link stretched over the card): 52px cover, title, "Chương N / total", 4px indigo progress bar. Built from reading history, most recent first, up to four; the section is absent when there is no history.

### Ranking
Sticky #f6f7fb panel, 12px radius: "Đọc nhiều nhất", eight numbered rows (title plus read count); numbers 1 to 3 are indigo, the rest grey.

### Inputs / Fields
- **Style:** white, 42px (40px in chapter search), 1px #cfcfcf stroke, 6px radius. The header search is 40px, #f1f2f6 fill with a leading icon, turning white with an indigo border and 3px mist ring on focus.
- **Focus:** border turns indigo, plus the global 2px indigo focus ring.
- **Error:** red border, 12.5px #b42323 message below.

### Navigation
- **Header:** one white bar, 68px, hairline bottom: logo (indigo mark plus 900 21px name), four sentence-case 14.5px 700 links (current and hover get indigo mist), search field, Đăng nhập and Đăng ký.
- **Mobile (900px and below):** nav and auth move into a native-dialog drawer from the right (320px max); the search field opens as a full-width row under the header from a search icon, and Escape closes it.
- **Footer:** #f6f7fb band: brand block plus three link columns (Đọc truyện, Sáng tác, Hỗ trợ), then a hairline and a base row with © and the demo-data note. Two columns on phones.
- **Back to top:** 44px white circle, hairline border, soft shadow.

### Chapter Table
Bordered list (hairline, 6px radius) of chapter links with right-aligned tabular dates; hover fills indigo mist, the current chapter is bold indigo deep with a small indigo "reading" tag.

### Reader
- **Bar:** sticky, 97% white, hairline bottom, 38px outlined controls that fill indigo on hover, a chapter select, and a 3px indigo progress line along the bottom edge.
- **Settings popover:** 248px, 8px radius, size and theme toggles; pressed toggles show indigo mist with indigo border.
- **Page:** see Typography (Reading) and Layout.
- **Dark mode:** follows the site theme: night ground, night surface page, night ink, night-indigo accents, no page shadow.

### Featured Banner
A contained card (14px radius, 320px tall) inside the page container, not full-bleed. Each slide is the story's cover photo (1400x560 crop) under a dark indigo-black scrim that fades left to right (flat 74% on phones), with white text: title, two-line description, translucent tag chips, two buttons, and the cover on the right, upright and unshadowed. The story palette colour shows while the photo loads. Controls: pause and dot indicators bottom-left, circular arrows at the edges (hidden on mobile). Shown on the unfiltered home only.

## Do's and Don'ts

### Do:
- **Do** use indigo for chrome and interaction states, and keep content areas neutral.
- **Do** let listing rows sell the story with its synopsis, and keep one link to the newest chapter with its relative time.
- **Do** separate list items with hairline rules (1px #e7e7e7), not cards.
- **Do** keep Mulish as the only family and build hierarchy from weight.
- **Do** keep covers flat: no shadow, spine or tilt.
- **Do** keep the reader at a 68ch measure with 1.85 line-height and support both light and dark modes.
- **Do** keep the brand name in the single BRAND constant; it is a placeholder.

### Don't:
- **Don't** copy the reference site's name, logo, or artwork, or bring back its signature pieces: a coloured top bar over a white sub-nav, uppercase menus, grey chapter pills with a red NEW tag, square page-number boxes, or a centred footer.
- **Don't** bring back the reference's green (#41855E); the indigo keeps the site from reading as a copy.
- **Don't** build card grids with hover overlays or gradient banners.
- **Don't** use orange for anything but ratings, or red for anything but errors.
- **Don't** put shadows on rows, chips, or buttons.
