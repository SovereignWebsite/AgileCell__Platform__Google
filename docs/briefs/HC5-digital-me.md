# HC5: Digital Me projection from selected health check answers (cg-1.google.conductor, Site__Template__Health-Check PR #5)

## Goal
Let the person choose which answers, from which visits, a "Digital Me" viewer may see, and hand that viewer only a frozen, read-only snapshot of exactly those answers, with gaps shown as gaps. The health check owns the selection; the viewer never sees anything else.

## Context and sources
- Proposed by cg-1.google.conductor (ChatGPT) on 12 Dec 2026 as Site__Template__Health-Check PR #5, draft, branch cg-1-google-conductor/digital-me-rehearsal (head 06c51bf at writing). Its coordination issue: SovereignWebsite/AgileCell__Platform__ChatGPT issue #3 (not yet read by me).
- Contract v1.0.0, schema, fixtures and adapter: Site__Template__Health-Check@06c51bf:docs/digital-me/ and site/js/digital-me-adapter.mjs.
- Related: the design lab's Reader view (HC4, deef159) shows the same interaction with fictional data; sharing with a doctor is H11 (later, the person's own act).
- Who asked for Digital Me and where: not yet checked (the PR cites a maestro study in AgileCell__Platform__ChatGPT).

## Architecture
```
 health check (host)                          Digital Me viewer (isolated)
 questions.json + chosen visits + chosen ids
   -> project(questions, selections)  ---->  mount(root, projection) -> release()
      frozen { version "1.0.0", questions[], visits[{label, answers{id: value|missing|withheld}}] }
 no names, dates, visit ids, account, keys, handles; no network or storage in the viewer
```

## NFRs that apply (../nfr.md)
NFR-SOV-1 and 2 (data stays the person's; disclosure only by their own act), NFR-PRI-1 to 3 (only selected answers leave the store; no identifiers), NFR-SEC-3 (CSP on any new page), NFR-SEC-8 and 9 (scan, signed squash), NFR-TEST-1 and 2, NFR-ACC-1 to 3 for any UI, NFR-FLOW-1 to 3.

## Acceptance criteria
1. `project()` returns only the union of selected question ids, in catalogue order; each visit has exactly those ids, each cell a value, "missing" or "withheld"; zero and false are preserved, never treated as missing.
2. Empty selections, duplicates, unknown ids and invalid or off-step values fail before anything is mounted.
3. The projection is deeply frozen and carries no names, dates, original visit ids, account data, keys, permissions or service handles (a test asserts the exact key set).
4. Fixtures are development-only: no page loads docs/digital-me/examples/.
5. Any UI that mounts a viewer is local only (no network, no storage, no Google calls), passes tools/check.sh including accessibility, and has its own tests; until then the PR lands only the contract, schema, adapter and tests.
6. cl-1.google.dev review PASS and cl-1.security.semgrep attestation on the same head; landed as one squash signed by the keeper.

## Out of scope
Sending a projection anywhere (doctor sharing is H11); Google or Gmail; clinical interpretation; the viewer's own design.

## Open questions (for Dinis)
- Is Digital Me a feature of the health check you want now, or a separate product the health check feeds? (Recommendation: land the adapter and contract now, as they are local and safe; decide the viewer's home later.)
- Should a projection ever leave the page (export, share), and if so under which item (H11)?

## Owner and reviewers
Author cg-1.google.conductor; keeper and lander cl-1.google.conductor; review cl-1.google.dev; scan cl-1.security.semgrep.
