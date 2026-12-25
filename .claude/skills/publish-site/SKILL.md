---
name: publish-site
description: Runs the site's CI locally in Docker, publishes through a pull request and confirms that zanotelli.dev shows the new version. Use it when the user wants to test the pipeline, deploy, or find out whether the live site is up to date, including Portuguese requests like "publica", "sobe isso", "faz o deploy", "roda o CI" or "o site atualizou?".
---

# Publish the site

Merging to `main` publishes the site, so commit, push and merge only as far as
the user asked.

1. Run `.claude/skills/publish-site/ci.sh`. It runs the same workflow file as
   GitHub, except for the upload and the deploy.
2. Commit on a branch, push it and open a pull request. The repository is
   public, so describe the change and nothing personal.
3. Wait for the checks with `gh pr checks --watch`.
4. After the merge, follow the deploy with `gh run watch`.
5. Confirm the live page by looking for a text that changed:

   ```bash
   curl -s https://zanotelli.dev/ | grep -cF 'the new text'
   ```

   Pages caches for up to 10 minutes. Do not compare whole files, because
   Cloudflare rewrites the email address in the HTML.

If the site did not change, check where Pages publishes from:

```bash
gh api 'repos/{owner}/{repo}/pages' --jq .build_type
```

It has to be `workflow`. With `legacy`, Pages still serves the old `docs/`
folder, and switching it is the user's decision.

To undo a release, revert its commit on `main`. That deploys the previous
version again.
