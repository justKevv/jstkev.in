# Design notes

## The feel

This is a personal portfolio with the warmth of a sketchbook and film-photo journal—not a polished SaaS dashboard. It should feel quiet, curious, human, and a little handmade. Let the work and photography carry the page; decorative details should add personality without competing for attention.

Useful shorthand: **clean canvas, handwritten voice, imperfect edges**.

## Visual principles

- **Start with white space.** White is the main surface. Use generous breathing room and centered, readable content widths rather than filling every available area.
- **Keep the palette restrained.** Use near-black and neutral grays for most text and structure. The deep red `#741C1C` is the main accent; reserve it for small moments such as the GitHub contribution scale, links, and heading marks. Pastel colors can appear in small, playful details such as project stack tape.
- **Prefer tactile details over polished effects.** Thin hand-drawn lines, slightly irregular edges, light paper borders, soft shadows, and small rotations fit better than glossy gradients, heavy outlines, or glass effects.
- **Let images feel like photographs.** Give photography room, keep natural aspect ratios when possible, and use simple frames or restrained shadows. Avoid forcing every image into the same crop if that loses its character.
- **Make the layout feel arranged by a person.** Small offsets and rotations are welcome. Keep the reading order and hierarchy clear; “messy” should be intentional, not hard to use.

## Typography and voice

- `Cause` is the main expressive typeface. Use it for navigation, headings, captions, and personal copy where its handwritten character supports the page.
- Keep body copy comfortable and calm: dark gray, moderate size, and relaxed line height. Use near-black for emphasis rather than adding more colors.
- The `文` mark uses the separate `YRDZST` font treatment. Keep it distinctive rather than reusing it for ordinary copy.
- Write in a direct, personal, lightly informal voice. Lowercase headings and conversational phrasing are part of the character; don’t make every page sound like marketing copy.
- Preserve semantic heading order. On project articles, `h1` through `h6` have distinct visual treatments; avoid broad descendant rules that flatten all text to the same size.

## Color references

| Use | Color |
| --- | --- |
| Main canvas / paper | White `#FFFFFF` |
| Main text | Near-black `#18181B` / neutral-900 |
| Supporting text | Neutral or zinc gray |
| Signature accent | Deep red `#741C1C` |
| Project tape details | Muted, translucent pastel colors |
| Missing-image surface | Simple light neutral gray |

The GitHub contribution component is the source of truth for the deep-red accent ramp. Use the strongest red sparingly; lower-opacity red works for small decorative marks.

## Layout and components

- **Navigation:** centered and minimal, with the animated `文` mark as the focal point.
- **Home:** a large watercolor torii artwork, compact personal introduction, and focused sections for work, contributions, and projects. Keep the introduction narrow and left-aligned.
- **Projects:** newest first. Project cards use a white photo-print frame, a stable but varied tilt/offset, a corner date seal, and lightly colored tape labels after the description. Pair cards on wider screens; stack them on narrow screens. Maintain a clear left-to-right reading order.
- **Project articles:** keep the project title and metadata distinct from the Markdown body. Use heading levels to communicate the outline; the deep-red brush mark on `h2` and smaller marker on `h3` are intentional accents, not a template for every element.
- **Gallery:** photography is the content. Use the masonry arrangement and lightbox rather than wrapping every photo in a decorative card.
- **Work experience:** photo prints, gentle rotations, and restrained motion support the handmade feeling. Keep controls and explanatory text secondary to the images.

## Interaction and accessibility

- Favor small, purposeful transitions over motion for its own sake. Follow `prefers-reduced-motion` and keep essential information available without hover.
- Keep links recognizable, focus states visible, and controls labeled. Decorative marks should be hidden from assistive technology when they convey no information.
- Use semantic HTML and a logical heading outline. Color and decoration should reinforce hierarchy, never be its only signal.
- At narrow widths, simplify the composition instead of shrinking text until it becomes difficult to read. Preserve the same content order and avoid horizontal overflow.

## When adding or changing a page

1. Start with the content and the existing site patterns; don’t add decoration just to fill space.
2. Use the white/neutral base and one restrained accent. Reuse `#741C1C` before introducing a new strong color.
3. Add one or two handmade details—such as a drawn underline, tape label, photo frame, or small rotation—and leave the rest quiet.
4. Check the page at desktop and mobile widths, including focus and reduced-motion behavior.
5. Keep styles scoped to the component or content area they belong to. Avoid global rules that erase typography hierarchy or affect unrelated pages.

## Where to look in the code

- Global font setup: `src/styles/global.css`
- Shared page shell and navigation: `src/layouts/MainLayout.astro`, `src/components/Navbar.astro`
- Home page: `src/pages/index.astro`
- Project cards and listing: `src/components/cards/ProjectsCard.astro`, `src/pages/projects.astro`
- Project article typography: `src/pages/projects/[slug].astro`
- Gallery: `src/pages/gallery.astro`
- Deep-red palette: `src/components/GitHubContributions.astro`
