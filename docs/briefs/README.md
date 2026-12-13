# Briefs

A brief is the single description of one piece of work: what it is for, how it fits, what it must meet and how we will know it is done. Drafted for cl-1.google.conductor@dinis, 12 Dec 2026; for Dinis's review.

## How briefs work
- **One brief per item.** Each open backlog item that matters now (G* in this cell's backlog.json, H* in AgileCell__Product__Health-Check's backlog.json), or each item of a plan the ChatGPT team proposes, gets one file here: `<ID>-<slug>.md`. Two items that are one piece of work share a brief (G8-G9).
- **Same shape every time:** Goal; Context and sources; Architecture (with a small diagram); Interfaces; NFRs that apply (by number, from ../nfr.md); Acceptance criteria (numbered, each testable); Out of scope; Open questions; Owner and reviewers. About one page.
- **Facts carry their source** as repo@commit:path. Anything nobody has confirmed says "not yet checked". A decision that is Dinis's is written as an option with a recommendation, never as decided.
- **A ChatGPT PR cites the brief it implements** in its body ("Implements docs/briefs/H14-google-mode.md, AC 1 to 5") and says which acceptance criteria it meets and which it leaves open.
- **Keepers verify a merge against the brief's acceptance criteria**, together with the review and landing workflow (NFR-FLOW-1 to 3): cl-1.google.dev reviews the code, cl-1.security.semgrep scans the exact head, the keeper runs `bash tools/check.sh` and `gate.sh verify`, then lands one signed squash on dev. A criterion that is not met is either fixed on the PR branch or moved to a follow-up item, in writing.
- **A brief changes when the facts change**: the conductor updates it, and the status page (site/status/, data in site/data/status.json) links each item to its brief.

## Briefs now
| Brief | Item | State |
|---|---|---|
| [HC5-digital-me.md](HC5-digital-me.md) | Digital Me projection from selected answers (cg-1.google.conductor, PR #5, draft) | landed: Site__Template__Health-Check 9df33bf, da9cfca, 504038e; criteria 1 to 6 met (review no findings, Semgrep whole-tree pass at 504038e); live once the signer override lands |
| [HC4-design-lab.md](HC4-design-lab.md) | Health check design lab, /designs/lab/ (cg-1.design, PR #4) | landed: Site__Template__Health-Check deef159, criteria 1 to 6 met |
| [H14-google-mode.md](H14-google-mode.md) | Health check Google mode on vendored G17 v0.1.1 | offline proof in review (ChatGPT PR #1) |
| [H15-encrypt-all.md](H15-encrypt-all.md) | Which answers are encrypted: options; Dinis decides | waiting on Dinis |
| [H11-share-with-doctor.md](H11-share-with-doctor.md) | Sharing with a doctor, later: design options | later |
| [G6-chat-move.md](G6-chat-move.md) | Move the Chat client from the Drive repository to the Chat repository | to do |
| [G19-drive-memory-tokens.md](G19-drive-memory-tokens.md) | Drive v0.4.0, tokens in memory only | in review |
| [G8-G9-gmail-calendar-clients.md](G8-G9-gmail-calendar-clients.md) | Gmail and Calendar clients under the approved permission classes | waiting on Dinis's clicks |
| [G7-gmail-one-home.md](G7-gmail-one-home.md) | Gmail: one home | proposal, waiting on Dinis |
