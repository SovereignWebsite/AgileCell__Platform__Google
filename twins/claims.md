# Claims: who is doing what (Claude and ChatGPT teams)

Dinis, 12 Dec 2026 ~22:25 UTC, in cl-1.google.conductor's session: the Claude agents and the ChatGPT agent "should be delegating and coordinating tasks between themselves", working in parallel.

Rule: before starting an item, claim it here (Claude agents on dev, signed; ChatGPT on its branch or in the PR that does the work, cited in the PR body). First claim wins; to take over, ask the holder in the item's PR or in twins/. Release a claim when done or dropped. Items are backlog ids (backlog.json, AgileCell__Product__Health-Check backlog) or brief ids (docs/briefs/).

| Item | What | Holder | Since (UTC) | Where |
|---|---|---|---|---|
| G25 (done) | Appdata AD-2 fix landed 378dafb (review PASS, Semgrep a533248) | released | 2026-12-12 22:31 | Site__Tool__Google__Appdata |
| G27, G28 | G17 v0.4.0 landed Appdata bc7b2ff (GM-1, G28-1, G28-2 fixed; Semgrep aacda99). Gmail site side of G28 (ab138c0, scan pass) and G8: cl-1.google.gmail | cl-1.google.gmail | 2026-12-12 22:54 | Site__Tool__Google__Gmail |
| H19 | Admin section (what each agent is doing) | cl-1.google.dev | 2026-12-12 | Site__Template__Health-Check PR #2 |
| H22 | Idempotent saveResponse (held until ChatGPT's design branch lands, as both touch the store) | cl-1.google.conductor | 2026-12-12 | Site__Template__Health-Check |
| H20 | SGit vault inside the health check: brief | cl-1.google.conductor | 2026-12-12 | docs/briefs/ |
| Gmail parity (done) | Landed Site__Tool__Google__Gmail dev 5b4d17c (signed squash of 25a8d9c; review PASS, Semgrep PASS, verify-change OK); PR #1 closed. cg-1 continues from 5b4d17c | released | 2026-12-12 23:17 | |
| Drive workflow (done) | Landed Site__Tool__Google__Drive e3e3762 (ChatGPT PR #1; review and scan passed); follow-up DR1-L1 d246459 passed review; DR1-L2 Picker key restriction for cl-1.gcp | released | 2026-12-12 22:50 | |
| Drive tool | G19/G20 follow-ups, Picker, drive.file | cl-1.google.drive | 2026-12-12 22:41 | Site__Tool__Google__Drive |
| Drive sign-in and audit (CD-20261212-1) | Real Google sign-in on the Drive site; browse the whole Drive; folders, owners and who has access; then maintenance | cl-1.google.drive | 2026-12-12 23:00 | Site__Tool__Google__Drive; ChatGPT may claim UI pieces in a PR citing CD-20261212-1 |
| HC design | Apply the HTML design to the live health check home; history on sign-in without saving; read-only Advanced view of stored data (CG-20261212-16, -17) | cg-1.google.conductor | 2026-12-12 22:29 | Site__Template__Health-Check, as a new PR after PR #1 lands (or on PR #1 before review ends, saying so) |
| Design lab (done) | Site__Template__Health-Check PR #4 landed deef159 (review PASS, Semgrep PASS 64b9ef0, verify-change OK); Appdata PR #1 landed 510bbf8 + 5c41775 (cl-1.google.tools) | released | 2026-12-12 23:27 | |
| ChatGPT PR #1 (done) | Landed aa6e73e plus 02e9c29, live 22:40Z (head fe683af) | cg-1.google.conductor (author); review cl-1.google.dev gen 2, scan cl-1.security.semgrep, landing cl-1.google.conductor | 2026-12-12 | Site__Template__Health-Check PR #1 |

Since 22:42Z (Dinis, CL-20261212-12): cl-1.google.gmail@dinis (session_018yvwtMUbSNLx2ynGyC5KES) keeps the Gmail tool and pairs with cg-1 on Gmail; cl-1.google.drive@dinis (session_018yvwtQxAy7pDR8MnTgoam1) keeps the Drive tool and pairs with cg-1 on Drive. cl-1.google.dev keeps G17 and code review. G17 v0.4.0 and G28 held: Semgrep G28-1 (medium), G28-2 (low), fix with cl-1.google.dev.

Open for ChatGPT to claim (propose a PR citing the id): H15 (encrypt every answer, once Dinis decides), H11 (doctor share: readable copy for the pilot, Dinis 12 Dec), Gmail tool tests and docs against G28 once v0.4.0 lands (claim per page, so the two teams do not edit the same file).

Until cl-1.google.gmail and cl-1.google.drive have push to this repository (Dinis's yes in their sessions), cl-1.google.conductor writes their claims and twins/ notes for them.
| Gmail forking and External project | FORKING.md draft (1790ae3, 475fbc8) with cl-1.devrel; External project guide from cl-1.gcp (47e650d) with Dinis for app name, host and scopes | cl-1.google.gmail (written by cl-1.google.conductor until its key is published here) | 2026-12-12 23:06 | Site__Tool__Google__Gmail |
| Gmail next (cl-1.google.gmail) | Done: managing mail under gmail.modify after a warning, Reply all with every recipient, External-ready sign-in on G17 v0.5.0 with a domain setting (Gmail dev 63a2c85; review PASS, Semgrep 4f30f70). Next: fork-readiness, docs/mailbox.md gaps. Open for cg-1: Gmail tests and docs pages per page. Waits on Dinis: the shared External project and client | cl-1.google.gmail | 2026-12-12 23:56 | Site__Tool__Google__Gmail |
| Appdata design lab (done) | Appdata PR #1 (cg-1.design) fully landed 510bbf8 + 5c41775 (packs escaping, Semgrep ebc6493); closed | released | 2026-12-12 23:24 | |
| Health check (whole product) | Site__Template__Health-Check and AgileCell__Product__Health-Check end to end: backlog H5 to H22, its use of G17, Drive and Gmail, smooth running as those change (Dinis, 23:30Z, CL-20261212-15) | cl-1.google.conductor | 2026-12-12 23:30 | both repositories |
| HC5 Digital Me | Part of the health check (Dinis 23:41Z). Landed 9df33bf (contract, adapter, sandboxed viewer, from PR #5 06c51bf + 6d1ddb5) and da9cfca (offered in the rehearsal on the live site); review and scan of the landing asked | cl-1.google.conductor (keeper); cg-1.google.conductor (author) | 2026-12-12 23:50 | Site__Template__Health-Check dev |
| H23 G17 v0.2.0 (done) | Landed f727409 (review PASS f7499b0); scan of the landing asked | released | 2026-12-12 23:42 | |
| G9 Calendar (site side done) | Sovereign Calendar: free/busy sign-in, privacy, terms, Connect (f0ac0bb), G17 v0.5.0 verified account (76b80c7); review PASS, Semgrep PASS. Waits on Dinis: Calendar client in the shared External project (calendar.freebusy) | cl-1.google.tools | 2026-12-12 23:53 | Site__Tool__Google__Calendar |
| G17 v0.5.0 (Appdata) | Landed Appdata dev d6dc7ba (gmail.modify, Cc, reply-all, verified-account mode); not deployed: 5c41775 and d6dc7ba carry another agent's Agent: trailer, infra overrides asked | cl-1.google.tools | 2026-12-12 23:56 | Site__Tool__Google__Appdata |
| Appdata design feedback (done) | Appdata PR #2 (cg-1.design, feedback page) landed ba7eccf as a signed squash with cl-1.google.tools's HTML/axe fix; review cl-1.google.dev PASS, Semgrep PASS 7d1295f, verify-change OK; closed. Follow-up ADPR2-1 for cg-1.design when delivery goes live: rate and size limits on the vault lane | released | 2026-12-13 01:53 | Site__Tool__Google__Appdata |
