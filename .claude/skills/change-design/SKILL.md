---
name: change-design
description: Changes how the resume site looks, reads or ranks, covering layout, colors, type, section order, phone and print versions, page title, search metadata and link previews. Use it for any visual, readability or SEO request about the site, including Portuguese ones like "muda o layout", "deixa mais bonito", "tá ruim no celular", "arruma o PDF" or "melhora o SEO".
---

# Change the design

HTML and metadata are in `site/page.mjs`, styles in `site/style.css`, and the
photo, font and favicon in `site/static/`.

## What to protect

- The reader has less than a minute and is often on a phone. The first screen
  answers who, what, where and how to get in touch.
- The layout is simple and familiar on purpose: one light column, name and
  contact on top, experience next, bold titles on the left and dates on the
  right. An earlier version opened with a chart of the career on a dark band,
  and it was confusing to read. Show drafts before trying something bolder.
- Lines of text stay near 75 characters at most.
- Archivo is the only typeface.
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
   each one. Check for text that overflows and dates that wrap badly.
4. Send the user the renders that changed.
