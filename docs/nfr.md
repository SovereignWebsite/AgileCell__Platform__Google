# Non-functional requirements: the cell's baseline (draft, 12 Dec 2026)

Home: SovereignWebsite/AgileCell__Platform__Google docs/nfr.md. Drafted for cl-1.google.conductor@dinis, for Dinis's review. Every brief in docs/briefs/ names the NFRs it must meet by number; a ChatGPT PR or a keeper's change that implements a brief is checked against them before it lands.

Each NFR has a statement, why, how it is verified, and its source as repo@commit:path. A row marked **(proposed)** has no source beyond this draft yet. "Not yet checked" means nobody has confirmed it.

Short names for sources used below:
- Charter: AgileCell__Platform__Google@46aa18d:docs/charter.md
- HC charter: AgileCell__Product__Health-Check@37d95bd:docs/charter.md
- Standard: Site__Agent__Dev@06975c7:site/factory/dinis-cruz/cl-1/google-dev/standard.md (draft v0.1; G18)
- G17 notes: Site__Tool__Google__Appdata@1692308:site/api/v0/v0.1/v0.1.1/notes/security.md
- Classes: Site__Agent__GCP@2958637:site/factory/dinis-cruz/cl-1/gcp/notes/2026-12-12__permission-classes.md

## 1. Sovereignty

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-SOV-1 | All of a person's data is stored only in their own Google account (their sheet, their Drive app data folder). We hold none: no server, no database, no copy, no logs of answers. | Dinis's key principle, 11 Dec 2026. | Review: no `fetch` to any host but Google's API hosts (CSP connect-src, NFR-SEC-3); no server code in the repository. | Charter, "Principle"; HC charter, "Principle" |
| NFR-SOV-2 | Sharing (for example with a doctor) happens only as the person's own act, from their own account. | Same principle. | Brief H11 acceptance criteria. | HC charter, "Principle" |
| NFR-SOV-3 | Every site has its own DNS name under sovereignweb.site; an OAuth origin is never a shared github.io host. | One origin per client; a github.io origin would let every project site use the client. | Review of clients.json and site/CNAME. | Charter, "Rules for the estate"; AgileCell__Product__Health-Check@37d95bd:docs/google-client-setup.md, answer A |

## 2. Security

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-SEC-1 | OAuth access tokens live in page memory only: never localStorage, sessionStorage, IndexedDB (encrypted or not), a cookie, a URL we build, a log or Git. A reload signs the user out. Short-lived OAuth `state` in sessionStorage is allowed for a redirect flow. | Dinis, ~21:18 UTC 12 Dec: "keep tokens memory only". | A test greps the module for storage APIs (G17 has one); Template tests/static.test.mjs; quality.mjs "No cookies". | Standard S2; G17 notes |
| NFR-SEC-2 | Scopes follow the approved permission classes: sovereign-web-platform takes non-sensitive scopes only (openid, email, profile, drive.appdata, drive.file); Gmail, Calendar, Contacts and Chat scopes go on the RiskMandate Internal project; a third External project only when a Gmail feature must serve outside users. Ask for exactly what the feature needs, incrementally, with `include_granted_scopes` off; refuse a token that grants more. | Keeps sovereign-web-platform out of restricted-scope review; least privilege. | Unit test of the scope list and refusal (G17 and Template store tests); review of clients.json against the class. | Charter, "Rules for the estate"; Classes; Standard S3 |
| NFR-SEC-3 | Every page has a meta Content-Security-Policy: `default-src 'none'`, `script-src 'self'` (plus `https://accounts.google.com/gsi/client` only on a page that signs in), `connect-src` limited to the hosts the page calls, `base-uri 'none'`, `form-action 'none'`. No inline script. | Anything in the page can use the token while it is open; the CSP is the defence. | Template tests/static.test.mjs (CSP on every page); Drive tools/check-csp.mjs; review. | Standard S5; G17 notes, "What it does not protect" |
| NFR-SEC-4 | Third-party code is vendored at an exact version and pinned by its manifest: the consumer checks the manifest's own hash, then each file's size, sha256 and sha384 SRI before import. | A moved byte in a shared library must not reach a page silently. | Test that fails on a changed byte (as docs/proof-h14/integrity.mjs does). | Standard S10 (proposed there), A3, E2; AgileCell__Product__Health-Check PR #1 head eabe12c:docs/proof-h14/integrity.mjs |
| NFR-SEC-5 | A passphrase-wrapped key uses PBKDF2-SHA256 at 600,000 iterations when written; a stored blob is refused unless its count is a whole number from 600,000 to 2,000,000 and its key derivation is one this version writes. | A doctored blob must not make unlocking cheap or hang the page (findings AD-1, HC-1). | G17 v0.1.1 test for AD-1; Template crypto tests. | G17 notes; Site__Tool__Google__Appdata@1692308:site/api/v0/v0.1/v0.1.1/notes/release.md; Site__Template__Health-Check@b759b1a:site/js/crypto.mjs |
| NFR-SEC-6 | Every encrypted value is bound by AES-GCM additional data to where it belongs (wrapped key: its wrapping kind; a sheet cell: spreadsheet id, column and row id), so a copied value fails to decrypt. | Stops cut-and-paste of ciphertext between sheets, rows or columns. | Test: a moved cell fails to open (G17 and Template tests). | G17 notes; Site__Template__Health-Check@b759b1a:README.md, "Tests" |
| NFR-SEC-7 | No secret in code or Git: no client secret, private key or token. Client IDs are public and copied from cl-1.gcp's clients.json. | Repositories are public. | quality.mjs leak scan on every build; review. | Standard S4; CLAUDE.md |
| NFR-SEC-8 | Licence to Push: every change is scanned by cl-1.security.semgrep; a new commit voids the attestation and the scan runs again on the new head. | The scan must cover what lands. | A signed Semgrep attestation for the exact head. | Charter, keepers' merge checks (cl-1.security.semgrep, 12 Dec 21:18Z) |
| NFR-SEC-9 | Signed squash landing: dev holds only commits signed by an agent's own key; an approved PR lands as one squash signed by the keeper, after `gate.sh verify` shows the squash tree equals the attested head's tree. | dev stays fully signed; what landed is what was scanned. | `.github/ci/signers.mjs` in tools/check.sh and the deploy; `licence-to-push/gate.sh verify` (Site__Platform__Semgrep 8212c3a). | Charter, "Unsigned ChatGPT commits" |

## 3. Privacy

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-PRI-1 | Demos use synthetic users and test data only; no real health data. | Health data is special category under UK GDPR (cl-1.gcp's assessment, as the charter records it). | Review; synthetic generator tests. | HC charter, "Rules"; Charter PoC step 4 |
| NFR-PRI-2 | Every health check page carries the notice: a template, not medical advice; please enter test data; your data stays in your own Google account. A privacy page lists what is stored where, and which answers are encrypted. | People must know what happens to what they type. | Template tests/static.test.mjs (notice on every page). | HC charter, "Rules"; AgileCell__Product__Health-Check@37d95bd:backlog.json H15 |
| NFR-PRI-3 | A new origin has home, privacy and terms pages before it goes on a consent screen. | Google's consent screen and our own rule. | Review of the origin's pages (HTTP 200). | Charter, "Rules for the estate" |

## 4. Accessibility

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-ACC-1 | Every page passes axe-core (WCAG 2.1 A and AA plus best practice) with no violations. | The deploy fails otherwise. | tools/check.sh, accessibility step (.github/ci/axe.mjs). | AgileCell__Platform__Google@46aa18d:tools/check.sh |
| NFR-ACC-2 | Every control works by keyboard alone, with a visible focus; a skip link leads to main. | Not everyone uses a mouse. | Manual keyboard pass by the keeper (proposed); axe covers part. | **(proposed)** |
| NFR-ACC-3 | Pages work at 360 px wide with no horizontal scroll, in light and dark colour schemes with AA contrast. | Phones; both schemes. | Playwright at 360 px (proposed); axe colour-contrast. | **(proposed)** |

## 5. Performance

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-PERF-1 | Static files only, served from GitHub Pages; no server, no build step needed to use the code (ES modules). | Anyone can clone and run it. | Review; `python3 -m http.server` runs the site. | CLAUDE.md; Standard A1 |
| NFR-PERF-2 | Small pages: no framework, no third-party script, no file over 2 MB in Git. | Fast on a phone; easy to audit. | .github/ci/size-check.mjs (2 MB); review. | AgileCell CLAUDE.md (2 MB); page weight **(proposed)** |

## 6. Reliability

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-REL-1 | Each Google flow has an offline proof: the whole flow runs against an in-memory double of Google, with real WebCrypto, before it touches a live account. | Find logic faults without accounts or clients. | node --test with `fetch` replaced by a function that throws. | Standard A6; AgileCell__Product__Health-Check PR #1 head eabe12c:docs/proof-h14/README.md |
| NFR-REL-2 | A save is idempotent: a retry after a lost reply leaves one row (stable response id, read before retry). | Networks fail after a write. | Test "lose the reply after appending a row". | AgileCell__Product__Health-Check PR #1 head eabe12c:docs/proof-h14/README.md |
| NFR-REL-3 | A demo mode runs the whole flow with an in-page twin, so the site works before any Google client exists. | The site must work and be testable without a client. | Template store tests; live demo check. | HC charter, "Rules" |

## 7. Versioning

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-VER-1 | Shared code is served at `/api/vX/vX.Y/vX.Y.Z/` (written once) and `/api/latest/` (moves), with a manifest.json per exact version (path, size, sha256, sha384). | Consumers pin an exact version. | `node tools/api-release.mjs check` (Appdata). | Standard A2, A3 |
| NFR-VER-2 | A published version folder is never changed; a fix is the next patch. | Pins and SRI hashes must keep working. | CI recomputes every hash and fails if a published byte moved. | Standard A4 |

## 8. Testability

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-TEST-1 | Tests run with `node --test`, Node 22, no dependencies, no network, no client ID, no browser. | One command after a clone. | The test run itself; `fetch` throws in tests. | Standard A6, E1; Site__Template__Health-Check@b759b1a:README.md, "Tests" |
| NFR-TEST-2 | Each change lands with the test that proves it. | Tests first. | Review. | Standard C1 |

## 9. Observability

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-OBS-1 | No analytics, no tracking, no cookies, no third-party script, no remote logging. Errors are shown to the person on the page, typed with an HTTP status, and go nowhere else. | We hold nothing about the person. | quality.mjs "No cookies"; CSP connect-src; review. | CLAUDE.md; HC charter, "Rules"; Standard A7 |
| NFR-OBS-2 | What we can observe is our own work: version.json and changes.json from the build, the board, now.md and the status page. | Progress is visible without watching users. | Build output. | AgileCell__Platform__Google@46aa18d:.github/ci/build.mjs |

## 10. Maintainability

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-MNT-1 | Code meets the cl-1.google.dev standard: secure, API driven, compliant to our specs, well documented, easy to clone. | Dinis's words to cl-1.google.dev (event c10c90ac, 14:32:33Z 11 Dec). | A review file per commit in Site__Agent__Dev reviews/. | Standard (draft; G18 waits on Dinis) |
| NFR-MNT-2 | Plain British English, no em dashes; each module has a README, release notes and security notes. | Agents and people read it. | quality.mjs "No em dashes" (pages); review. | CLAUDE.md; Standard D1, D2 |

## 11. Review and landing workflow

| # | Statement | Why | Verified by | Source |
|---|---|---|---|---|
| NFR-FLOW-1 | A ChatGPT contribution comes as a branch and PR (commits may be unsigned) and cites the brief it implements. | One brief, one set of acceptance criteria to check. | Keeper checks the PR body. | Charter, "ChatGPT team"; docs/briefs/README.md |
| NFR-FLOW-2 | Each PR passes: keeper checks (no workflow, key, policy or CNAME changes; no secrets), code review by cl-1.google.dev, Semgrep scan of the exact head, `bash tools/check.sh`. Keeper fixes go on the PR branch as signed commits, and then review and scan run again. | Dinis, ~21:45 UTC 12 Dec: "you make a change into that PR". | Review files; attestation; check.sh output. | Charter, "Improving PRs" |
| NFR-FLOW-3 | The keeper lands it as one signed squash on dev with trailers PR:, Co-authored-by: and the reviewers' verdicts, closes the PR with a link, and ChatGPT continues from dev. | dev stays signed; ChatGPT sees the result. | signers.mjs; the closed PR's link. | Charter, "Unsigned ChatGPT commits" |
