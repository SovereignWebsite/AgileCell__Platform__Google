# G7: Gmail, one home

## Goal
One place where the Gmail product is built: Site__Tool__Google__Gmail. The other Gmail places are marked as records or gateways, so nobody builds Gmail twice.

## Context and sources
- G7 (todo; conductor proposes, Dinis decides via cl-1.decisions): AgileCell__Platform__Google@46aa18d:backlog.json.
- Gmail is in four places: the tool (Site__Tool__Google__Gmail), its record cell (AgileCell__Tool__Gmail), the agents' site (Site__Agent__Mail) and the live Email cell (AgenticCells__Cell__Email, the only working Gmail client); signoff.mjs is a byte-identical copy (recorded, not re-checked): AgileCell__Platform__Google@46aa18d:docs/map.md, "Duplicated" 2.
- Classes: Gmail scopes on RiskMandate Internal: Site__Agent__GCP@2958637:.../notes/2026-12-12__permission-classes.md.

## Architecture
```
 Site__Tool__Google__Gmail      product (code, API, app)     <- builds here
 AgenticCells__Cell__Email      live gateway, until the tool has its own client (G8)
 AgileCell__Tool__Gmail         record (marked, read-only)
 Site__Agent__Mail              record (marked, read-only)
```

## Interfaces
A short "this is a record; the product lives at ..." notice in each record repository's README and home page; the tool's README names itself the product home.

## NFRs that apply
NFR-SOV-3, NFR-MNT-1, NFR-MNT-2, NFR-FLOW-1 to 3.

## Acceptance criteria
1. Dinis's decision recorded (words, time, session) through cl-1.decisions.
2. Each record repository carries the notice and a link to the product home (checked by reading each home page).
3. map.md shows one product home for Gmail and no duplicate code still being changed (a search finds no new commits to signoff.mjs outside the tool).
4. The Email cell keeps working until the tool's own client exists (G8); no change to its client.

## Out of scope
Moving the Email cell's live gateway; the CRM; any Google Cloud change.

## Open questions
Who keeps the two record repositories (their keepers have left or handed over, per map.md)? Agreement of the Email cell's keeper (not yet asked).

## Owner and reviewers
Proposer: cl-1.google.conductor. Decision: Dinis via cl-1.decisions. Doing: cl-1.google.tools (tool), keepers of the record repositories. Reviewer: cl-1.google.dev.
