# zanotelli.dev

My resume as data. [`resume.json`](resume.json) follows the
[JSON Resume](https://jsonresume.org) standard, a small Node script turns it
into one static page, and GitHub Actions publishes it to
[zanotelli.dev](https://zanotelli.dev).

## How it works

- `resume.json` holds all the content.
- `site/` holds the page template, the styles and the static files.
- `build.mjs` writes the finished site to `dist/`.
- `build.test.mjs` checks the result: no resume value goes missing, dates are
  right in any time zone, and search engines get what they need.
- `.github/workflows/site.yml` runs the tests on every pull request and
  deploys `main` to GitHub Pages.

There is nothing to install besides Node 22 or newer.

## Commands

```bash
node build.mjs                          # build the site into dist/
node --test                             # build it and check the result
.claude/skills/change-design/shots.sh   # desktop, phone and print renders
.claude/skills/publish-site/ci.sh       # run the GitHub workflow in Docker
```

The last two need Docker, and the last one also needs
[act](https://nektosact.com) 0.2.99 or newer as a GitHub CLI extension:
`gh extension install nektos/gh-act`.

## Working with Claude Code

`CLAUDE.md` explains the repository, and three skills cover the usual work:

- `/update-resume` changes what the resume says.
- `/change-design` changes how the page looks, reads and ranks.
- `/publish-site` runs the CI locally, publishes and checks the live site.

## Credits

The typeface is [Archivo](https://github.com/Omnibus-Type/Archivo), under the
SIL Open Font License.
