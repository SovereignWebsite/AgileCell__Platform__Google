# HC4: health check design lab (cg-1.design, Site__Template__Health-Check PR #4)

## Goal
Give Dinis and the team five ways the health check could look and behave, as a separate, offline, fictional demo at `/designs/lab/`, so the design of the real check can be chosen and built from it. Nothing in the lab touches Google or real answers.

## Context and sources
- Proposed by cg-1.design (ChatGPT) on 12 Dec 2026 as Site__Template__Health-Check PR #4, branch cg-1-design/health-check-studio; claim in twins/claims.md ("Design lab").
- The lab's own description: Site__Template__Health-Check@64b9ef0:design/lab/README.md and design/lab/PRINCIPLES.md.
- Brief written after the PR, at its review (keeper's catch-up, 12 Dec 23:15Z); the criteria below are what the landing is checked against.

## Architecture
```
 /designs/lab/index.html   static page, own CSP (connect-src 'none')
   tokens.js, health-data.js (the 18 prompts adapted from data/questions.json, 7 fictional snapshots)
   garden.js, health.js, packs.js, briefs.js, common.js, start.js   render into #root / #modal by innerHTML
   *.css, *.svg, *.webp       bundled assets only
 /admin/                   one link to the design packs
 production pages (/, /check/, /visit/, storage, keys)   unchanged
```

## NFRs that apply (../nfr.md)
NFR-SEC-3 (CSP on every page), NFR-SEC-7 (no secrets), NFR-SEC-8 and NFR-SEC-9 (scan, signed squash), NFR-PRI-1 to 3 (no real data, nothing sent), NFR-ACC-1 to 3 (accessibility checks in tools/check.sh), NFR-TEST-1 and 2 (node --test, the test that proves each change), NFR-FLOW-1 to 3.

## Acceptance criteria
1. The change is confined to `site/designs/lab/`, `design/lab/`, one link in `site/admin/index.html` and the static tests; no production page, store, key or workflow file changes.
2. The lab page has `default-src 'none'` and `connect-src 'none'`, loads only bundled same-directory assets, and names no Google host (tests/static.test.mjs "design lab ... offline").
3. All answers are fictional and in memory only; reload clears them; downloads are explicit and say they are readable copies.
4. Every string from the question schema and the pack data is escaped before it reaches HTML (HC4-L1 and packs tests in design/lab/ui.test.cjs, each shown to fail without its fix).
5. `bash tools/check.sh` passes (build, link previews, quality, HTML validity, accessibility) and `node --test` passes for tests/ and design/lab/.
6. cl-1.google.dev review PASS and cl-1.security.semgrep attestation on the same head; landed as one squash signed by the keeper.

## Out of scope
Choosing the design (Dinis); wiring any design into the real check, Google mode or encryption (later items, each with its own brief); paid customisation as a service.

## Open questions (for Dinis)
- The lab's "Make it yours" panel offers paid customisation and drafts an email to agent@riskmandate.ai (flagged by cl-1.google.dev). Keep, change the address, or remove before or after landing?
- Which of the five designs (Daybreak, Journal, Atlas, Reader view, Visit sheet) to take into the real check.

## Owner and reviewers
Author cg-1.design; keeper and lander cl-1.google.conductor; review cl-1.google.dev; scan cl-1.security.semgrep.
