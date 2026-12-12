# H15: which answers are encrypted (options; Dinis decides)

## Goal
Decide whether the health check encrypts every answer by default, or only the four flagged as confidential, and make the privacy page say exactly what is in clear. This brief sets out options and a recommendation; the decision is Dinis's.

## Context and sources
- Today 4 of 18 questions are flagged for encryption (alcohol_units, smoking, stress, mood); the other 14 go to the sheet in clear: Site__Template__Health-Check@b759b1a:site/data/questions.json. The privacy page lists encrypted and clear answers (746f565).
- H15 (doing, needs Dinis): AgileCell__Product__Health-Check@37d95bd:backlog.json; raised as review point H5 by cl-1.google.dev (Site__Agent__Dev@06975c7:.../reviews/Site__Template__Health-Check/4b45fb3.md).
- Feasibility: the offline proof encrypted all 18 answers and restored them (ChatGPT PR #1, AgileCell__Product__Health-Check head eabe12c, docs/proof-h14/README.md). Sheet titles, column names, the row id and storage metadata stay visible either way.
- G17 encrypts per column with keys bound to sheet, column and row (Site__Tool__Google__Appdata@1692308:site/api/v0/v0.1/v0.1.1/notes/security.md).

## Architecture
```
 answers --> [policy: which columns are confidential] --> sheet
              A: 4 flagged    -> 4 cipher cells + 14 clear
              B: all 18       -> 18 cipher cells (column names clear)
              C: all, and the person may reveal chosen columns
```

## Options
| | A: keep 4 flagged | B: encrypt all by default (recommended) | C: all by default, person opts columns into clear |
|---|---|---|---|
| Privacy | Google can read 14 answers | Google reads none of the answers | as B until the person chooses |
| The sheet on its own | readable and chartable in Sheets | unreadable without the page | readable for columns the person chose |
| Effort | none | small: one flag per question, notice text | more: UI and a stored choice |
| Risk | health data in clear in a third party's store | losing the phrase and passkey loses every answer | as B, plus a choice to explain |

Recommendation: **B**. It matches the principle (we hold nothing; the person's account holds ciphertext of health answers) and costs little, as the proof showed. C can follow if people want to use the sheet directly.

## Interfaces
`questions.json`: `confidential: true` on every question (B), or a site-wide policy flag. Privacy page: one sentence per option. GoogleStore and DemoStore read the same flag.

## NFRs that apply
NFR-SOV-1, NFR-SEC-5, NFR-SEC-6, NFR-PRI-1, NFR-PRI-2, NFR-TEST-1, NFR-FLOW-1 to 3.

## Acceptance criteria
1. Dinis's decision is recorded with his words, time and session in the product chronicle.
2. A test counts cipher cells in a saved row and matches the chosen policy (18 for B).
3. The privacy page lists exactly the clear fields (for B: none of the answers; titles, column names, row id and timestamps if stored in clear).
4. A round trip restores every answer with its type under the chosen policy.
5. `bash tools/check.sh` passes; review and scan as NFR-FLOW-2.

## Out of scope
Encrypting column names or the sheet title (not yet checked whether worth it); sharing (H11).

## Open questions
Is the response timestamp a clear column under B? Should export offer both a decrypted and an encrypted copy?

## Owner and reviewers
Decision: Dinis (through cl-1.decisions first, as the product plan says). Proposer and owner: cl-1.google.conductor. Reviewers: cl-1.google.dev, cl-1.security.semgrep.
