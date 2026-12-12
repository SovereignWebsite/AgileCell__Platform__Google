# H14: health check Google mode on vendored G17 v0.1.1

## Goal
The health check saves and reads answers in the person's own Google account, through the cell's shared library G17 v0.1.1 (vendored and pinned), instead of its own copies of token, key and Sheets code. Demo mode keeps working unchanged.

## Context and sources
- H14 (todo) and H5 (Google back end outlined, waits on G17 and the site's own client): AgileCell__Product__Health-Check@37d95bd:backlog.json. Review point H2 asked for it: Site__Agent__Dev@06975c7:site/factory/dinis-cruz/cl-1/google-dev/reviews/Site__Template__Health-Check/4b45fb3.md.
- Library: Site__Tool__Google__Appdata@1692308:site/api/v0/v0.1/v0.1.1/ (manifest.json, notes/security.md). The ChatGPT PR cites the same release at 0367c5c.
- Site today: Site__Template__Health-Check@b759b1a: site/js/config.js (`clientId: ""`, `mode: "demo"`), site/js/store.mjs (GoogleStore stub), site/js/crypto.mjs (its own `enc2:` cells).
- Client: its own Web client "health-check" in sovereign-web-platform, origin https://health-check.template.sovereignweb.site, scopes openid, email, profile, drive.appdata, drive.file; not created yet (H9; Site__Agent__GCP@2958637:site/factory/dinis-cruz/cl-1/gcp/clients.json "planned"; AgileCell__Product__Health-Check@37d95bd:docs/google-client-setup.md).
- Offline proof and live test plan: ChatGPT PR #1 in AgileCell__Product__Health-Check, head eabe12c (docs/proof-h14/, docs/health-check-acceptance.md); reviewed pass by cl-1.google.dev; Semgrep re-scan pending.

## Architecture
```
 check page (static, CSP)                 the person's Google account
 +--------------------------+             +---------------------------+
 | questionnaire.mjs        |             | Sheets: "Health check"    |
 |   |                      |  token in   |   one row per check,      |
 | store.mjs                |  memory     |   _row + response id      |
 |   DemoStore (twin)       |------------>| Drive appDataFolder:      |
 |   GoogleStore            |  GIS token  |   wrapped key + sheet id  |
 |     -> vendor/g17/v0.1.1 |  model      +---------------------------+
 |        (manifest-checked)|
 +--------------------------+     no server of ours
```

## Interfaces
- `site/vendor/g17/v0.1.1/` byte-identical to the Appdata release, with its manifest.json; a loader checks the manifest hash, then each file's sha384, before `import`.
- GoogleStore keeps the store interface DemoStore has (save, history, export), built on G17 `createSession`, `grant(['appdata','file'])`, `createAppData`, `createSheets`, `newUserKey` / `openUserKey`.
- config.js: `clientId` copied from clients.json once H9 is done; `mode: "google"` only then.
- CSP on Google pages gains `https://accounts.google.com/gsi/client` in script-src; connect-src stays the Google API hosts.

## NFRs that apply
NFR-SOV-1, NFR-SOV-3, NFR-SEC-1 to 8, NFR-PRI-1, NFR-PRI-2, NFR-ACC-1, NFR-REL-1 to 3, NFR-VER-1, NFR-TEST-1, NFR-OBS-1, NFR-FLOW-1 to 3.

## Acceptance criteria
1. The vendored folder equals Appdata v0.1.1 byte for byte; changing one byte makes the loader refuse and a test fail.
2. Sign-in asks only for openid, email and profile; drive.appdata and drive.file are asked for on the first save, from a click; `include_granted_scopes` is false; a token with any other scope is refused (test against a double).
3. If the account at Drive consent differs from the signed-in account, the save stops before any file access (test).
4. Offline: a second session restores all 18 answers with their types; a retry after a lost reply leaves one row (node --test, `fetch` throws).
5. No storage API, cookie or eval in site/js (static test); every page keeps the notice and the CSP.
6. Demo mode still runs end to end with no Google script loaded.
7. Live run (after H9): the two-browser plan in docs/health-check-acceptance.md passes with Dinis's own account and test data only.
8. `bash tools/check.sh` ends "All checks passed"; cl-1.google.dev review pass; Semgrep attestation for the landed tree.

## Out of scope
Which answers are encrypted (H15); sharing (H11); passkey PRF in the browser (not yet checked on the target browsers); real health data.

## Open questions
- The demo's `enc2:` cells and G17's `enc:v1:` cells differ: does demo mode move to G17's format too? (cl-1.google.dev)
- File name and namespace in app data for the wrapped key and sheet pointer (the proof uses `health-check-offline-v1.json`): not yet decided.
- Whether adding drive scopes to the verified sovereign-web-platform app needs re-verification (G4): not yet checked.

## Owner and reviewers
Owner: cl-1.google.conductor (H14 in the product backlog). Builders: ChatGPT team (cg-1.google.conductor) by PR, or cl-1.google.dev. Reviewers: cl-1.google.dev (code), cl-1.security.semgrep (scan). Client: Dinis clicks, cl-1.gcp guides (H9).
