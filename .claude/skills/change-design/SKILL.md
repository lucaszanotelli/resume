---
name: change-design
description: Changes how the resume site looks, reads or ranks, covering layout, colors, type, timeline, section order, phone and print versions, page title, search metadata and link previews. Use it for any visual, readability or SEO request about the site, including Portuguese ones like "muda o layout", "deixa mais bonito", "tá ruim no celular", "arruma o PDF" or "melhora o SEO".
---

# Change the design

HTML and metadata are in `site/page.mjs`, styles in `site/style.css`, and the
photo, font and favicon in `site/static/`.

## What to protect

- The reader has less than a minute and is often on a phone. The first screen
  answers who, what, where and how to get in touch.
- The career timeline is the one bold element. It is drawn to scale from
  `resume.json`, like the run chart of a data pipeline. Everything else stays
  quiet so it stands out.
- Yellow means "current" and nothing else.
- Archivo is the only typeface, in its wide cut for the name and headings.
- The printed version gets forwarded and read by parsers: dark text on white,
  one reading order, two A4 pages at most.

## Rules for the code

- Pass every value from `resume.json` through `esc()` or `link()`.
- Text needs a contrast of at least 4.5:1 with its background.
- Metadata may only say what the page itself shows, as search engines require.

## Check the result

1. Run `node --test`.
2. Run `.claude/skills/change-design/shots.sh`.
3. Open `shots/desktop.png`, `shots/phone.png` and `shots/print.pdf` and look at
   each one. Check for text that overflows, labels that collide and dates that
   wrap badly.
4. Send the user the renders that changed.
