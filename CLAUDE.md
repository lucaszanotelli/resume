# zanotelli.dev

A one-page resume site. `resume.json` holds the content, `build.mjs` renders it
into `dist/`, and GitHub Actions publishes `dist/` to GitHub Pages. Cloudflare
handles the DNS and proxies the site.

## Layout

- `resume.json`: all content, in the JSON Resume format
- `site/page.mjs`: HTML template, search metadata and career timeline
- `site/style.css`: screen and print styles, inlined into the page
- `site/static/`: files copied as they are (photo, font, favicon)
- `build.test.mjs`: checks on the finished page
- `.github/workflows/site.yml`: tests on pull requests, deploys `main`
- `docs/`: the previous site, live until Pages switches to GitHub Actions.
  Do not edit it. Delete it once the first Actions deploy is live.

## Commands

- `node --test` builds the site and checks it. Run it after every change.
- `.claude/skills/change-design/shots.sh` renders desktop, phone and print into
  `shots/`. Look at all three after a visual change.
- `.claude/skills/publish-site/ci.sh` runs the workflow locally in Docker.

## Rules

- The repository is public. Anything that would not go on the resume itself
  stays out of files, commit messages and pull requests.
- Content lives only in `resume.json`. Never invent or round up a fact, number,
  date or title. Ask instead.
- The site, the docs and the commits are in English.
- No dependencies, no build tools, and no requests to third parties. The page
  has to work without JavaScript.
- Merging to `main` publishes the site, so commit, push and merge only when
  asked.
