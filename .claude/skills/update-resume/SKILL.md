---
name: update-resume
description: Changes what the resume says by editing resume.json, such as a new job, promotion, date, skill, certification, project, language or a rewritten bullet. Use it whenever the content of the site or CV changes, even if resume.json is not mentioned, including requests in Portuguese like "atualiza meu currículo", "adiciona essa experiência", "mudei de cargo", "tirei uma certificação" or "melhora esse texto".
---

# Update the resume

The page, the printed version and the search metadata are all generated from
`resume.json`, so a content change never needs HTML.

1. Read `resume.json` and find the entry to change.
2. Write only what the user said or confirmed. An invented number, date, tool or
   title can cost them their credibility. When a bullet needs a result you do not
   have, ask for it.
3. Write in English, also when the request is in Portuguese. Start a bullet with
   what was done and end it with the result.
4. Run `node --test`. It fails when a value does not reach the page, which
   usually means a wrong key.
5. Show the user the text before and after. For a new entry, also check the
   layout with `.claude/skills/change-design/shots.sh`.

## Keys

- `basics.label`: `Profession | stack | stack`. The first part becomes the page
  title, the others go into the description that search engines show.
- `work`: `name` (employer), `url`, `position`, `startDate`, `endDate`,
  `summary`, `highlights`. Leave out `endDate` for the current job.
  Describe a client by sector and size, never by name.
- `volunteer`: like `work`, with `organization` instead of `name`.
- `education`: `institution`, `url`, `area`, `startDate`, `endDate`, `courses`.
- `projects`: `name`, `url`, `description`, `startDate`, `endDate`,
  `highlights`.
- `skills`: `name` (the theme) and `keywords`.
- `certificates`: `name` and `date`. Remove one when it expires.
- `languages`: `language`, `fluency`.
- `interests`: `name`, `keywords`.

Dates are `YYYY-MM-DD`. A promotion is a new `work` entry with the same `name`,
placed above the previous role. The page groups them under one employer.
