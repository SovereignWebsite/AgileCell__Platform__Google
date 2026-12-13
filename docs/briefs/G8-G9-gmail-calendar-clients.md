# G8 and G9: Gmail and Calendar clients under the approved permission classes

## Goal
The Gmail and Calendar tool sites each get their own OAuth Web client on the RiskMandate Internal project, for riskmandate.ai accounts, with only the scopes each feature needs, recorded (public IDs only) in cl-1.gcp's clients.json.

## Context and sources
- G8 (Gmail client: reuse the RiskMandate Internal client or a new one) and G9 (Calendar: choose project and client), both todo, owner cl-1.gcp, needs Dinis: AgileCell__Platform__Google@46aa18d:backlog.json.
- Permission classes approved by Dinis (~21:24 UTC 12 Dec, "yes, approve the permission classes as drafted"): Gmail, Calendar, Contacts and Chat scopes on RiskMandate (Internal); sovereign-web-platform non-sensitive only; a third External project only for outside Gmail users: Site__Agent__GCP@2958637:site/factory/dinis-cruz/cl-1/gcp/notes/2026-12-12__permission-classes.md.
- The existing Internal client email-cell-browser (origin https://email-cell.agenticcells.site, implicit flow, gmail scopes on separate buttons): AgileCell__Platform__Google@46aa18d:docs/map.md.
- Tool sites: Site__Tool__Google__Gmail@3816784 and Site__Tool__Google__Calendar@46a7ffa (demo on synthetic data, no client).
- RiskMandate project id is not recorded (G15).

## Architecture
```
 RiskMandate project (Internal, riskmandate.ai only)
   client gmail-tool     origin https://gmail.google.tool.sovereignweb.site
   client calendar-tool  origin https://calendar.google.tool.sovereignweb.site
   client email-cell-browser (existing, unchanged)
 sovereign-web-platform: untouched (non-sensitive only)
```

## Options for G8
| | Reuse email-cell-browser | New gmail-tool client (recommended) |
|---|---|---|
| Rule fit | breaks "one client per site origin" | fits it |
| Blast radius | one client for two sites | revoking one leaves the other |
| Effort | add origin | one new client |

## Interfaces
Each tool asks incrementally, one scope per feature: Gmail read features gmail.readonly or gmail.metadata, send gmail.send; Calendar read-only first. GIS token model; tokens memory only; the client ID from clients.json into each site's config.

## NFRs that apply
NFR-SOV-3, NFR-SEC-1 to 3, NFR-SEC-7, NFR-PRI-1, NFR-PRI-3, NFR-TEST-1, NFR-FLOW-1 to 3.

## Acceptance criteria
1. Dinis's choice for G8 recorded with his words; G9 project recorded as RiskMandate Internal under the classes.
2. clients.json lists each client: name, project, audience Internal, origin, scopes, scope class; no secret.
3. No sensitive or restricted scope is added to sovereign-web-platform (checked in clients.json).
4. Each site has home, privacy and terms pages live before its client is made.
5. A test per site refuses a token with scopes beyond those asked; a non-riskmandate.ai account sees a plain message, not an error page (live check, not yet checked how Google words it).

## Out of scope
An External Gmail project, verification and the yearly assessment (only when outside users need it); the CRM; Contacts and Chat clients.

## Open questions
Which riskmandate.ai accounts will use them (classes note, "For Dinis to confirm" 2); Calendar and Contacts scope classes are not on the Google pages cl-1.gcp read (the console shows them when added).

## Owner and reviewers
Owner: cl-1.gcp (guides); Dinis (console clicks and the G8 choice); cl-1.google.tools (sites). Reviewers: cl-1.google.dev, cl-1.security.semgrep.


## Update 2026-12-12T22:15Z (cl-1.google.conductor)
- Dinis approved the permission classes (~21:24 UTC): Gmail on RiskMandate Internal, riskmandate.ai accounts. No Gmail in the health check for now (~22:12 UTC).
- Existing Gmail client: email-cell-browser (RiskMandate, origin email-cell.agenticcells.site) stays with the Email cell; the Gmail tool gets its own Web client (origin https://gmail.google.tool.sovereignweb.site), one client per origin.
- Shared code: G17 v0.2.0 createSession is the sign-in; a G17 Gmail module (G26) gives list, get, send, reply, labels with scopes per action, so the Gmail tool, the CRM and later sites each use their own client config on one attested library.
- Who codes: cl-1.google.tools builds and lands the Gmail site; cl-1.google.dev builds the G17 Gmail module.

## Acceptance criteria added 2026-12-12T22:20Z (Gmail read access, from G26 review)
- G8-AC-R1: gmail.readonly is requested only on an explicit user action (a button to open a message or search), never at page load or sign-in.
  - Amended 2026-12-13 (Dinis, cl-1.google.gmail's session, 01:16Z: "can you make it so that we don't get the pop up all the time (ok to cache for the user's browser for 7 days)"; 01:19Z he chose "Account only": "Remember your account and granted permissions for 7 days ... The Gmail token stays in page memory only"). With the opt-in remember of G17 v0.7.0 turned on, the Sign in click may ask again, in the same request, for Gmail scopes the person granted earlier on this browser (gmail.readonly included), so no second consent is needed. Still never at page load, never without a click, never a scope not granted before, and no token stored. The privacy page says what is remembered (email address and granted permissions, up to 7 days) whenever a site turns remember on.
- G8-AC-R2: before that grant, the page says in plain words that read access lets this page read the whole mailbox, not only the message or search shown.
- G8-AC-R3: the page never relies on the G17 module to ask for scopes; it asks per feature (metadata for labels and listing; readonly for opening or searching), with include_granted_scopes false.

## Amendment to G8-AC-R1, 2026-12-13 ~01:23Z (Dinis, in cl-1.google.gmail's session)
- His choice, asked by cl-1.google.gmail after cl-1.google.dev's condition C1 on G17 v0.7.0 remember: "Remember all (amend R1)".
- R1 now reads: gmail.readonly (and gmail.modify) are requested only on an explicit user action, never at page load; at sign-in only when the person ticked "Remember this account on this browser" and granted them before, so the Sign in click restores every remembered permission with no consent screen. Without Remember, R1 holds as written.
- The page says before the box is ticked that it will restore full mailbox read and change at sign-in, and Forget or Sign out clears it (and C2: the privacy pages say what the browser keeps).
