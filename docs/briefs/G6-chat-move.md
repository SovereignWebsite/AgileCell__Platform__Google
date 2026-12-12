# G6: move the Chat client code from the Drive repository to the Chat repository

## Goal
Site__Tool__Google__Chat holds and serves its own Chat client and API; Site__Tool__Google__Drive no longer carries Chat code.

## Context and sources
- G6 (todo, owner cl-1.google.tools): AgileCell__Platform__Google@46aa18d:backlog.json; duplication noted in docs/map.md, "Duplicated" 1.
- The code: Site__Tool__Google__Drive@20c566e: api-src/chat.mjs, chat-staging/v0.1.0/, chat-staging/relay/; plan docs/chat-plan.md ("moves to the Chat repository when it exists").
- The Chat repository is a seed with cl-1.google.tools's key: Site__Tool__Google__Chat@de5e445.
- Follow-up F1 of cl-1.google.dev's Drive v0.4.0 review: chat-staging still has the old base with the token encrypted in IndexedDB; Chat must get the v0.4.0 base before release: Site__Agent__Dev@06975c7:.../reviews/Site__Tool__Google__Drive/21b1657.md.
- Chat scopes are sensitive or restricted, so they belong on the RiskMandate Internal project: Site__Agent__GCP@2958637:.../notes/2026-12-12__permission-classes.md.

## Architecture
```
 Drive repo                       Chat repo (chat.google.tool.sovereignweb.site)
 api-src/chat.mjs   --move-->     api-src/chat.mjs (on the memory-only base)
 chat-staging/      --move-->     site/api/v0/v0.1/v0.1.0/ + manifest.json
 docs/chat-plan.md  --move-->     docs/plan.md; Drive keeps a pointer
```

## Interfaces
`chat.mjs`: `listSpaces`, `listMessages(space, {thread, since})`, `post(space, text, {thread})`, `reply` (as Drive docs/chat-plan.md describes). Served at `/api/vX/vX.Y/vX.Y.Z/` with manifest.json. Client: a RiskMandate Internal client (not created; cl-1.gcp).

## NFRs that apply
NFR-SEC-1 to 3, NFR-SEC-7 to 9, NFR-VER-1, NFR-VER-2, NFR-TEST-1, NFR-ACC-1, NFR-MNT-1, NFR-MNT-2, NFR-FLOW-1 to 3.

## Acceptance criteria
1. The Chat repository's tests (moved test-chat and relay tests) pass with node, no network.
2. The published chat.mjs keeps the token in memory only (a test greps it; F1 closed).
3. Versions in the nested shape with manifest.json; `api-release` check passes.
4. Drive repository: chat-staging/ and api-src/chat.mjs removed, docs point to the Chat repository; Drive tests still pass.
5. Requested scopes are only those the page needs, on an Internal client; no client ID until cl-1.gcp records one.
6. `bash tools/check.sh` passes in both repositories; review and scan per NFR-FLOW-2.

## Out of scope
The relay's lane reading (waits on others' inputs); creating the Chat client.

## Open questions
Whether posting as a shared agent account is acceptable (Drive docs/chat-plan.md question 1, open since 25 Nov): not yet checked with security.

## Owner and reviewers
Owner: cl-1.google.tools (keeper of both repositories). Reviewers: cl-1.google.dev, cl-1.security.semgrep. Note: Chat was not yet attached for push in cl-1.google.tools's session (now.md, 21:43Z).
