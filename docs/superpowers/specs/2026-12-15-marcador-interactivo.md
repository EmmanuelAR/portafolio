# Marcá lo que te importa

**Date:** 2026-12-15
**Status:** Implementing
**Supersedes:** the "Do not" section of `2026-09-14-brand-redesign.md` where the two conflict.

## Idea

The blue marker stops being decoration that draws itself. It becomes the visitor's tool.

- Blue and red marks stay Emmanuel's, drawn by GSAP.
- Orange (`#ec6d25` at 45% opacity) is what the visitor marks.
- Marks accumulate in `sessionStorage` and become the message: WhatsApp on asesorías, call notes and email on the portfolio.
- The header face (smile, calm, serious, tired) reacts to the section and turns smile while anything is marked. It stays in the header. The floating avatar does not return.

## Allowed exceptions to the 2026-09-14 prohibitions

- An irregular highlighter stroke (SVG background), still animated with `background-size`.
- A marker-nib cursor on `.markable` only, for fine pointers. The rest of the page keeps the system cursor.
- Cross-document view transitions (a left-to-right wipe) between areas. No WebGL, no dark mode, no shadows, no radius above 4px.

## Behavior

- Marking is a `button` with `aria-pressed`. No text fields.
- With no marks, every WhatsApp `href` is identical to today. Package-card messages never change.
- The hero template's two blanks fill with the chosen business and the marked problems. An Instagram visit appends a sentence to the Instagram message instead of replacing it.
- Asesorías hero (the `h1` and the reel) does not fade or split: it is the LCP and an A/B test rewrites its text.
- `prefers-reduced-motion` shows the end state. Content is in the server HTML.
- `/material` is out of scope. Its header keeps the logo face because it does not mount the marks provider.
- Testimonial reels render only when `TESTIMONIALS` has entries.

## Copy that still needs a human pass

- Chat scripts in `lib/asesoriaDemo.ts`.
- First-person problem lines (`problems[].message`) in `lib/asesoriaLanding.ts`.
- The word chosen for each asesorías `h2`, in `lib/titleMark.ts`.
