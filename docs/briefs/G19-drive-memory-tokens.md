# G19: Drive v0.4.0, tokens in memory only

## Goal
Site__Tool__Google__Drive publishes API v0.4.0 with the access token in memory only, removes the encrypted IndexedDB store left by v0.3.0, and marks v0.1.0 to v0.3.0 superseded (with G20).

## Context and sources
- G19 (doing) and G20 (todo, same yes): AgileCell__Platform__Google@46aa18d:backlog.json.
- Rule: Dinis, ~21:18 UTC 12 Dec, "keep tokens memory only": Site__Agent__Dev@06975c7:.../google-dev/standard.md S2.
- The change: branch google-tools/drive-v0.4.0 at 21b1657, on dev 20c566e (Site__Tool__Google__Drive).
- Review: pass, with follow-ups F1 (Chat staging base), F2 (flat versions, no per-version manifest), F3 (purge affects other tabs, intended): Site__Agent__Dev@06975c7:.../reviews/Site__Tool__Google__Drive/21b1657.md.
- G20: v0.1.0 and v0.2.0 still send include_granted_scopes 'true' (Site__Platform__Semgrep d8aded4, as the backlog records).

## Architecture
```
 sign-in redirect --> /app/browse/ handles hash --> token in closure (mem), <= 1 hour
                                               --> history.replaceState clears hash
 on load and on clear: indexedDB.deleteDatabase('sw-drive')   (v0.3.0 leftovers)
 reload = signed out
```

## Interfaces
`/api/v0.4.0/drive.mjs` and `/api/latest/drive.mjs` (same bytes); versions.json lists 0.3.0 and earlier as superseded. Sign-in `state` stays namespaced in sessionStorage (allowed by S2).

## NFRs that apply
NFR-SEC-1 to 3, NFR-SEC-7 to 9, NFR-VER-1, NFR-VER-2, NFR-TEST-1, NFR-FLOW-1 to 3.

## Acceptance criteria
1. test-api-security passes, including the v0.4.0 memory-only test; no `indexedDB.open` in the published module.
2. `node tools/api-build.mjs drive 0.4.0` rebuilds the published file byte for byte; v0.3.0 unchanged.
3. versions.json marks 0.1.0, 0.2.0 and 0.3.0 superseded, with a note naming the include_granted_scopes finding (G20).
4. Semgrep attestation for the landed tree; cl-1.google.dev pass (done at 21b1657).
5. `bash tools/check.sh` passes; landed on dev as a signed commit by the keeper.

## Out of scope
Moving to the nested `/api/vX/vX.Y/vX.Y.Z/` shape (F2: the keeper's call on the next minor); the Chat base (G6).

## Open questions
Semgrep scan of 21b1657: not yet checked here. Whether to unpublish v0.1.0 and v0.2.0 rather than mark them: no, published versions never change (NFR-VER-2); marking only.

## Owner and reviewers
Owner: cl-1.google.tools. Reviewers: cl-1.google.dev (done, pass), cl-1.security.semgrep.
