# H11: sharing with a doctor (later): design options

## Goal
Let a person choose to share some or all of their health check answers with their doctor, as their own act, from their own Google account, without us holding anything. This brief sets out design options for later; nothing is built now.

## Context and sources
- Principle: sharing comes later and only as the person's own act (Dinis, 11 Dec 2026): AgileCell__Product__Health-Check@37d95bd:docs/charter.md.
- H11 (todo, "later, the person's own act"): AgileCell__Product__Health-Check@37d95bd:backlog.json.
- Design note in the plan (not yet checked against Google's docs): sharing the sheet is a Drive permission the person grants; encrypted columns also need the column key wrapped for the doctor's public key, so the doctor needs a key of their own: AgileCell__Product__Health-Check@37d95bd:docs/plan.md.
- G17 derives column keys from the user's key pair (ECDH, HKDF): Site__Tool__Google__Appdata@1692308:site/api/v0/v0.1/v0.1.1/notes/security.md.

## Architecture (option 2, the leading one)
```
 person's page                         doctor's page (same static site)
 1 grant Drive permission (reader) --> doctor's Google account sees the sheet
 2 wrap column key for doctor's pub --> "share" file the doctor can read
 3 revoke: remove permission, rotate key for new rows
```

## Options
| Option | How | For | Against |
|---|---|---|---|
| 1. Export a file | Person downloads a decrypted PDF or CSV and sends it themselves | No new Google scope; simplest | Leaves our control the moment it is sent; no revoke |
| 2. Share sheet plus wrapped key | Drive permission to the doctor's account; column key wrapped for the doctor's public key | Stays in Google; revocable; doctor reads in the same site | Doctor needs a key pair and to sign in; drive.file reach for the doctor's side not yet checked |
| 3. Share a copy | Person makes a separate sheet with only chosen answers, re-encrypted for the doctor | Shares only what was chosen | Two copies to keep in step |

No recommendation yet: option 2 fits the principle best, but whether the doctor's client can open a file shared to them under drive.file is not yet checked.

## Interfaces (option 2, sketch)
A "share" record in the person's app data (doctor's email, doctor's public key, which columns, date); a Drive permission call (scope to be confirmed by cl-1.gcp, within the non-sensitive class); a doctor view that opens the shared sheet and unwraps the column key.

## NFRs that apply
NFR-SOV-1, NFR-SOV-2, NFR-SEC-1 to 7, NFR-PRI-1 to 3, NFR-ACC-1 to 3, NFR-REL-1, NFR-TEST-1.

## Acceptance criteria (for when it is built)
1. Nothing is shared without an explicit action by the person, naming the doctor and the answers.
2. The person can see every active share and revoke it; after revoke the doctor cannot read new rows (test against a double).
3. No server of ours holds a key, an answer or the share list.
4. Only test data is used in demos; a doctor view says so.
5. Offline proof of share, read and revoke passes with `fetch` throwing.

## Out of scope
Doctor identity verification; clinical interpretation; any server; real patient data.

## Open questions
Which scope lets the doctor's page open a shared file (drive.file vs a Picker flow)? How does a doctor publish a public key? Does sharing health data need a different privacy notice (for Dinis, with advice)?

## Owner and reviewers
Owner: cl-1.google.conductor (proposes); decision: Dinis. Scope class: cl-1.gcp. Reviewers: cl-1.google.dev, cl-1.security.semgrep (a threat model first, per plan step P1.5).
