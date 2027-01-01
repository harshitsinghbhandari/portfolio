# AGENTS.md

Guidance for AI agents working on this repo. Read this before editing.

## Project Overview

Harshit Singh's one-page personal site, live at `hsbhandari.com`. Plain
static HTML in `public/`: no framework, no dependencies, no build step. Hosted
on Vercel, deployed automatically from `main`.

The only page is `/`. `vercel.json` redirects every other path to `/`, except
`/tools` and `/static` (sent to subdomains) and the files in `public/`.

## Ironclad Rules

Read these before doing anything. Violating them is worse than not making
the change at all.

1. **Public content requires Harshit's review.** AI-assisted drafting,
   rewriting, shortening, and polishing are allowed during iteration. Treat
   all such copy as a draft until Harshit has reviewed and approved it. Do
   not describe AI-written copy as final or publish it without his explicit
   review.

2. **Never ever add a stub button, link, or anything clickable without
   something real behind it.** No `href="#"`, no `onClick={() => {}}`, no
   "coming soon" affordances, no nav items pointing to routes that do not
   exist. If the destination is not built yet, do not put the entry point on
   the page. A broken link is worse than a missing feature.

3. **No em-dashes anywhere.** Not in copy, comments, commit messages, or
   chat. Use a period, comma, colon, semicolon, or parentheses instead.
   Existing em-dashes you encounter should be replaced.

4. **Agent Orchestrator belongs to Orchestrator Inc.** The project lives at
   `github.com/OrchestratorInc/agent-orchestrator` with 8,000+ stars; the
   company site is `orchestrator.inc`. Do not reintroduce "Composio",
   "ComposioHQ", "Untrivial", "Untrivial-ai", or "AgentWrapper" names or
   links.

5. **Do not invent recognitions, awards, or credentials.** Anything claimed
   on the site must be real and verifiable.

6. **Verify a route exists before linking to it.** The only site route is
   `/`. If you add a link or CTA pointing anywhere else,
   confirm the target is one of the meta endpoints or an external URL, not
   an internal page.

## Key Paths

- `public/index.html`: the whole page, including styles, meta tags and JSON-LD.
- `public/campus-sunset.webp`: game screenshot in the Made-up worlds section.
- `public/hsb.jpg`: portrait referenced by the JSON-LD `Person`.
- `public/opengraph-image.png`: 1200x630 shot of the header, with the barbell shortened to fit.
  Retake it if the header or barbell changes.
- `public/llms.txt`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`,
  `favicon.svg`, `apple-icon.png`: metadata. The site description is repeated
  in `index.html`, `llms.txt` and the manifest, so change them together.
- `vercel.json`: static output config and all redirects. **Any new file in
  `public/` must be added to the exclusion list in the last redirect**, or it
  will redirect to `/`.

## Commands

```bash
python3 -m http.server 8000 -d public
```

## Style Notes

- The nav is a loaded barbell: each plate links to the section with the same
  colour. Work red `#c4122f`, Sport blue `#0c4da2`, Made-up worlds yellow
  `#f6c500`, Anime and books green `#006b3a`, Home white. Page is `#dde2e5`,
  ink is `#101214`.
- One typeface: Archivo (variable weight and width), from Google Fonts.
- Respect `prefers-reduced-motion`.

## Deploy

- `main` is the deployable branch. Vercel auto-deploys on push.
- Production domain: `hsbhandari.com`. The former `theharshitsingh.com`
  domain redirects to it.
- Leave the `/tools` and `/static` redirects alone unless explicitly asked. The
  www redirect is handled at the Vercel domain level.

## Memory About Harshit

- Major: **IEOR (Industrial Engineering & Operations Research)** at IIT
  Bombay. **Not CS.** Always check before writing "CS student".
- Year: **3rd year**, class of 2028.
- GitHub: `harshitsinghbhandari`. Email: `harshit@hsbhandari.com`. X:
  `the_hsbhandari` (verified against the JSON-LD `sameAs` in `public/index.html`; the old
  `HSBhandari955` handle is stale, do not reuse it).
- Hermes is Nous Research's, not his.
