# Make it yours

For adopters: work through these steps in order to turn your copy of the starter into your own design system. The showcase stays, as your documentation. You may remove all of LUNARITY's branding; only the [`LICENSE`](../LICENSE) notice has to stay.

Start from a repository of your own, created with **Use this template** on GitHub, then clone it and run `pnpm install` (it needs Node.js `^22.13.0 || >=24`, see the [README](../README.md#getting-started)). The `gh` commands below are optional and need the [GitHub CLI](https://cli.github.com/), run inside your clone.

## 1. Edit the site configuration

**Change** every value in [`src/site.ts`](../src/site.ts): `name`, `shortName`, `description`, `shareDescription`, `author.name`, `author.url`, `repositoryUrl` and `siteUrl`. The showcase, the page metadata and Storybook read from it. For GitHub Pages without a custom domain, `siteUrl` is `https://<owner>.github.io/<repository>/`.

`description` is what search results show, and `shareDescription` is the text in link previews.

**Verify:** `pnpm test` passes, including the branding guard test (`src/site.test.ts`), which fails if your new name or links are written out anywhere else in the code. In `pnpm dev`, the tab title, header and footer show your name; in `pnpm storybook`, so does the sidebar.

## 2. Replace the Open Graph image and favicon

**Change** these files, keeping their names:

- `public/og.png`: the image in link previews, 1200 x 630 pixels. It has the project name drawn into it.
- `public/favicon.svg`: the tab icon.

The header draws the same star as the favicon (`Sparkle` in `src/showcase/ui/Header.tsx`). Change it if your mark is different.

**Verify:** open `public/og.png` and check that it is yours. In `pnpm dev`, the tab shows your icon.

## 3. Update the package metadata

**Change** `name`, `author` and `homepage` in `package.json`. Keep `"private": true`: the starter is a template, not a package ([ADR 0001](adr/0001-starter-is-a-template-not-a-package.md)).

**Verify:** `pnpm install --frozen-lockfile` and `pnpm build` succeed.

## 4. Point the agent docs and the issue tracker at your repository

**Change:**

- `AGENTS.md`: the project name in the first paragraph, and the repository name under "Issue tracker".
- `docs/agents/issue-tracker.md` and `docs/agents/triage-labels.md`: they name no repository as shipped. Edit them if you track issues elsewhere or call the labels something else.
- `GLOSSARY.md`: put your name in the title and describe your design system. The terms "Starter" and "Adopter" are about the template, so remove them.
- `docs/adr/0001-starter-is-a-template-not-a-package.md`: delete it. It records a decision about the starter, not about your design system.

**Create the triage labels.** A repository created from a template gets only GitHub's default labels. The issue forms apply `needs-triage`, and GitHub silently skips a label that does not exist. `wontfix` is a default label; add the other four, here or under **Issues > Labels**:

```bash
gh label create needs-triage --color fbca04 --description "Maintainer needs to evaluate this issue"
gh label create needs-info --color d876e3 --description "Waiting on reporter for more information"
gh label create ready-for-agent --color 0e8a16 --description "Fully specified, ready for an AFK agent"
gh label create ready-for-human --color 1d76db --description "Requires human implementation"
```

**Verify:** `gh repo view --json nameWithOwner` prints the repository you wrote into `AGENTS.md`, and `gh label list` shows all five labels of `docs/agents/triage-labels.md`.

## 5. Turn on deploys and vulnerability reporting

These are settings of your repository on GitHub; a copy does not inherit them.

**Change, to turn on deploys** (skip this if you don't want to publish the showcase yet):

1. **Settings > Pages > Build and deployment > Source:** choose **GitHub Actions**. A private repository needs a paid GitHub plan for Pages.
2. **Settings > Secrets and variables > Actions > Variables:** add the repository variable `DEPLOY_PAGES` with the value `true`, or run `gh variable set DEPLOY_PAGES --body true`. Until then the deploy workflow is skipped.
3. Only if your site is served from the root of its domain (a custom domain, or a repository named `<owner>.github.io`): in `.github/workflows/deploy.yml`, set `VITE_BASE: /`. As shipped, the workflow always builds for `/<repository>/`, and at a root address the showcase would not find its scripts and styles. Set a custom domain under **Settings > Pages**, and use its address as `siteUrl` in `src/site.ts`.

**Change, for vulnerability reports:** `SECURITY.md` sends reporters to GitHub's private vulnerability reporting, which GitHub offers for public repositories only.

- In a public repository, enable **Private vulnerability reporting** in the security settings (**Settings > Advanced Security**).
- In a private one, rewrite `SECURITY.md` to name a channel you do read.

**Clean up a leftover.** Deploys don't depend on this, and it applies even if you don't publish. `.github/workflows/deploy.yml` still names the starter's own repository, which always deploys: make the job condition `if: vars.DEPLOY_PAGES == 'true'`, and shorten the last comment line at the top to `# Also set the repository variable DEPLOY_PAGES to true.`

**Verify:**

- Deploys: push to `main`, or run `gh workflow run deploy.yml`. The Deploy run succeeds (not "skipped"), and your `siteUrl` shows the showcase, styled, with Storybook under `storybook/`. If you skipped deploys, the run shows as skipped.
- Vulnerability reports: in a public repository, `gh api "repos/{owner}/{repo}/private-vulnerability-reporting"` prints `{"enabled":true}`. In a private one, `SECURITY.md` names your channel and no longer mentions GitHub private vulnerability reporting.

**Protect `main`.** GitHub does not carry rulesets or merge settings over to a repository created from a template. `.github/ruleset-main.json` is the starter's ruleset: a pull request is required, the CI `check` status must pass (the branch need not be up to date), history stays linear, only squash merges are allowed, and `main` can't be deleted or force-pushed. Run these in your repository (`gh` infers it from the clone):

```sh
gh api -X POST "repos/{owner}/{repo}/rulesets" --input .github/ruleset-main.json
gh api -X PATCH "repos/{owner}/{repo}" \
  -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false \
  -F delete_branch_on_merge=true \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
```

The `check` status only exists after CI has run once, so push to `main` or open a first pull request before relying on it. A private repository needs a paid GitHub plan for rulesets. Verify with `gh api "repos/{owner}/{repo}/rulesets" --jq '.[].name'`, which prints `main`.

## 6. Rewrite the README

**Change** `README.md` so it describes your design system: your title, links, screenshots and license line, and no "Use it as a starter" section. The sections on getting started, scripts and architecture stay true for your copy.

The screenshots in `docs/images/` show the starter. After rebranding, run `pnpm screenshots` to regenerate them from your showcase, or delete them and the script.

`CONTRIBUTING.md` asks for an issue before a pull request. Adjust it if you work differently.

**Verify:** `pnpm format:check` passes, and every link and image in the rendered README works.

## 7. Reset the CHANGELOG

**Change** `CHANGELOG.md`: keep the introduction, replace the entries and the release links below them with your own, for example a single `## [Unreleased]` heading. You can instead keep the history. Either way, note which version of the starter you copied (the top entry), so that you know which later changes you might port by hand.

**Verify:** `pnpm format:check` passes, and no link in the file points at a release you don't have (history you chose to keep still links to the starter's).

## 8. Keep the LICENSE

**Change** nothing that is there. The MIT license requires its copyright line (`Copyright (c) 2026 LUNARITY`) and permission notice to stay in copies. You may add your own copyright line.

A credit is optional and appreciated, for example in your README:

```markdown
Based on [Foundation Starseed](https://github.com/LUNARITYai/foundation-starseed).
```

**Verify:** `LICENSE` still holds the original copyright line and the full permission notice.

## 9. Delete this checklist

**Search for leftovers** first:

```bash
git grep --untracked -niE 'foundation[ -]?starseed|lunarity' -- . ':!LICENSE' ':!CHANGELOG.md' ':!docs/make-it-yours.md'
```

It should print nothing, apart from the credit if you added one. Sample content that says only "Starseed" (the example view, input placeholders) is neutral demo data; keep it or change it as you like.

**Then delete** `docs/make-it-yours.md`.

**Verify:** `pnpm lint`, `pnpm format:check`, `pnpm test` and `pnpm build` pass, and CI is green after you push.
