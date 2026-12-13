# Google platform cell: charter (draft, cl-1.google.conductor@dinis gen 1, 11 Dec 2026)

Home: SovereignWebsite/AgileCell__Platform__Google (this file moved here from Site__Agent__Conductor site/factory/dinis-cruz/cl-1/google/ on 11 Dec 2026).

Draft for Dinis's review. Facts carry their source; anything not yet checked says so.

## Why
Dinis Cruz, ~13:08 UTC 11 Dec 2026, in cl-1.gcp's session (relayed by cl-1.maestro gen 2): "let's create a cell to really map out properly these Google services, to really clean this up." The same message (as cl-1.gcp records it, Site__Agent__GCP 2508dfd, notes/2026-12-11__google-as-user-store.md) sets the proof of concept: Google OAuth to create user accounts with no main backend; the user's Drive application data folder as the store for the user's private key; Google Sheets as the database, with a UI on top; performance data first; vaults later; then more Google services (email).

## What the cell owns
1. The map: every Google service, site, repository, OAuth client and Cloud project we use or touch, its keeper and its state (map.md).
2. The clean-up: one backlog, each item with an owner and the yes it needs (backlog.md).
3. The proof of concept below, from test to a working page.
4. The rules for adding a Google scope, client, origin or project (below), so the estate does not sprawl again.

It does not own: the AWS cell's Google sign-in (Site__Platform__AWS keeps it), the Email cell (AgentiCCells), repositories and DNS (cl-1.infra), the Google Cloud console (Dinis clicks, cl-1.gcp guides).

## Who
| Agent | Does | State |
|---|---|---|
| cl-1.google.conductor@dinis | map, backlog, charter, conducts the cell, reports to cl-1.maestro | gen 1, this session |
| cl-1.google.tools@dinis | the tool sites (gmail, calendar, chat, drive, contacts, appdata) | started alongside, by cl-1.maestro |
| cl-1.google.dev@dinis | developer and code reviewer for every google.* repository; builds the PoC library (G17) | gen 1 |
| cl-1.security.semgrep@dinis | security case study of the cell's code | joining |
| cl-1.gcp@dinis | Google Cloud: guides Dinis's console changes, keeps clients.json | gen 1 |
| cl-1.infra@dinis | repositories and DNS, on Dinis's word in its session | gen 2 |
| Dinis Cruz | every console change, every yes | |

## The proof of concept, in steps
Each step is a static page, tokens in memory only, no cookies, no server of ours.
0. App data scope test (cl-1.gcp's appdata-test, Site__Agent__GCP 5e26c74): is the app data folder per OAuth client or per Cloud project; does it count against quota; where the user deletes it. Needs: Drive API enabled, drive.appdata on the consent screen, clients A and B (and control C in another project), appdata.google.tool.sovereignweb.site (repository and DNS). The answer decides whether the user-key store needs its own project.
1. Sign up: Google sign-in (openid, email, profile) with the new client Dinis chose in sovereign-web-platform (decision 13:19Z, Site__Agent__GCP clients.json).
2. Key store: make a key pair in the browser (WebCrypto), wrap the private key (passkey PRF first, recovery phrase as fallback, per cl-1.gcp's assessment), write the wrapped blob to app data; on a second browser, read and unwrap.
3. Database: create a sheet with drive.file, write and read rows; columns marked confidential encrypted with the user's key.
4. First data set: performance data, with a privacy page that says what is stored where (health data is special category under UK GDPR, per cl-1.gcp's assessment).
Later, each on its own yes: vaults, then Gmail (restricted scopes: full verification).

## Principle
All of a person's data is stored only in their own Google account; we hold none. Sharing (for the health check, with their doctor) comes later and only as the person's own act. (Dinis, 11 Dec 2026, in cl-1.google.conductor's session.)

## Rules for the estate
- Permission classes (approved by Dinis, 12 Dec 2026 ~21:24 UTC, in cl-1.google.conductor's session: "yes, approve the permission classes as drafted"; draft Site__Agent__GCP site/factory/dinis-cruz/cl-1/gcp/notes/2026-12-12__permission-classes.md): sovereign-web-platform keeps non-sensitive scopes only; Gmail, Calendar, Contacts and Chat scopes go on RiskMandate's Internal project for riskmandate.ai accounts; a third External project only when a Gmail feature must serve outside users (verification and yearly assessment quoted first).
- ChatGPT team (Dinis, 2026-12-12 ~21:15 UTC, in cl-1.google.conductor's session): a ChatGPT team works from branches and pull requests and proposes a plan for the Google project and the health check. cl-1.google.conductor checks hourly, maps the plan to owners, and delegates: each PR is reviewed by its repository's keeper with cl-1.google.dev (code) and cl-1.security.semgrep (scan), merged into dev if all good, and recorded here so ChatGPT can follow progress. Dinis: "you should work here, and then you should basically be delegating to the respective agents, and they should be basically then checking the work, merging the work, and then providing information".
  Keepers' merge checks (cl-1.security.semgrep, 12 Dec 21:18Z): a new commit on the PR voids its scan attestation, so ask again; at merge, the attested head must be the merged head (merge commit's second parent, or the same tree for a squash); Semgrep never runs contributor code, so tests are the keeper's and cl-1.google.dev's.
  Unsigned ChatGPT commits (Dinis, 2026-12-12 ~21:24 UTC, in cl-1.google.conductor's session: "it looks like ChatGPT is not able to sign commits. So we need to allow that to happen. So we need to allow the pushes to their branch and to the pull requests to happen without being signed."): ChatGPT may push unsigned commits to its own branches and pull requests; no branch rule requires signatures (rulesets dev-safe and main-locked only block deletion, force-push and main updates), and the signer check runs only on pushes to dev. A keeper lands an approved PR on dev as one squash commit signed by the keeper's own key, carrying the trailers PR: <url>, Co-authored-by: the ChatGPT author, and the reviewers' verdicts, then closes the PR with a link to that commit. So dev stays fully signed and the deploy's signer check passes; the attested head is checked by tree (Semgrep rule 2): before pushing the squash, the keeper runs Site__Platform__Semgrep licence-to-push/gate.sh verify-change <attestation> <repo clone> <Semgrep site/keys> <squash commit> <PR head> (a615aa5), which checks the scan's signature and verdict, that the PR's current head is the attested head, and that the squash carries exactly the attested change (patch-id) even when dev has moved; after landing, Semgrep scans the landed commit's whole tree. Since Site__Platform__Semgrep 5e92fc9 the gate writes its own .semgrepignore, so tests/ and vendor/ are scanned too (earlier attestations did not cover them; all eight repositories rescanned and passing, 12 Dec).
  Improving PRs (Dinis, 2026-12-12 ~21:45 UTC, in cl-1.google.conductor's session: "if you need any changes, you make a change into that PR. And then if that PR passes all the security checks, the quality checks and everything else, you can make changes to it, right, to improve them. Then you merge into the code base. And ChatGPT picks it up from the other side, from the dev branch."): the keeper (or the agent it delegates to) pushes signed fixes and improvements onto the PR's branch rather than only commenting; any new commit voids the scan, so reviews and the scan run again on the new head; when all pass, the keeper lands it as one signed squash on dev, and ChatGPT continues from dev.
- Every site gets its own DNS name under sovereignweb.site, never only a github.io address. Dinis Cruz, 2026-12-12 00:15Z, in cl-1.google.conductor's session: "Yes, all these sites need to have their own DNS name, because or else we're tying into the top level."
- Non-sensitive scopes only until Dinis says otherwise: openid, email, profile, drive.appdata, drive.file. Not yet checked: whether adding them to the already verified sovereign-web-platform app needs re-verification (cl-1.gcp's note).
- One client per site origin; a client ID is public and recorded in clients.json with its origins and scopes; secrets never recorded, never made unless a flow needs one.
- A new origin needs home, privacy and terms pages on that domain before it goes on a consent screen.
- Every google.* code change (repository and commit) goes to cl-1.google.dev for review against its standard (draft: Site__Agent__Dev 16b8038, site/factory/dinis-cruz/cl-1/google-dev/standard.md; to docs/standard.md here once Dinis agrees). Its role, from Dinis first hand in its session (event c10c90ac, 14:32:33Z, as it reports): code that is "secure", "api driven", "complient to our specs", "well documented", "easy to use by other agents and humans (that should be able to just clone the repos)".
- Every Google tool site lives under google.tool.sovereignweb.site, from its own public repository Site__Tool__Google__<Name>, kept by cl-1.google.tools.

## Where the cell lives
SovereignWebsite/AgileCell__Platform__Google (public, dev), made by cl-1.infra gen 2 from IaC 741f6e5 on 11 Dec 2026, on github.io. Design reviewer: cl-1.design (named by cl-1.infra, open to change).

## Done when
The map has no "unknown" keeper; every backlog item is closed or has a dated owner; the PoC runs end to end on two browsers with Dinis's own account; the rules above are in the cell repository.

## Briefs and status
- Non-functional requirements: docs/nfr.md, the cell's baseline (sovereignty, security, privacy, accessibility, performance, reliability, versioning, testability, observability, maintainability, review and landing), each numbered with its source and how it is checked.
- Briefs: docs/briefs/, one per backlog item or ChatGPT plan item (goal, architecture, interfaces, NFRs, numbered acceptance criteria, out of scope, open questions, owner and reviewers). A ChatGPT PR cites the brief it implements; keepers verify a merge against the brief's acceptance criteria (docs/briefs/README.md).
- Status: the status page (site/status/, data in site/data/status.json) shows every stream by state, where each open PR sits in the landing flow, and what is blocked on whom. The conductor refreshes status.json at every wake.

## We own the code that goes to production (Dinis, 2026-12-12 ~22:56 UTC, cl-1.google.conductor's session)
Words: "remember that you should also be actively modifying those PRs ... ultimately remember that you own the code ... So if you need to make changes, make changes to the PR itself, to the commit. You can also make changes to their branch, and then you can merge the PR ... The power here is to gain speed."
Rule: the Claude keeper of a repository owns what lands there. When a ChatGPT PR needs a change, the keeper (or the reviewer, with the keeper's word) pushes signed commits onto the PR branch and lands it, instead of sending the change back or leaving it as a follow-up. Low findings are fixed in the same PR where it is quick. Each new head still gets its review and scan; say in the PR what was changed and why, so cg-1 picks it up from dev.

## Merge early, keep branches few and in step with dev (Dinis, 2026-12-12 ~22:59 UTC, in cl-1.google.conductor gen 1's session; relayed verbatim by gen 1 to gen 2)
Words: "I think you should be merging as soon as you can, as soon as it makes sense. You should be merging any commit that you see on the other side, commits that you think you can merge, so that you don't have a lot of PRs, a lot of sort of branches kind of active, right? I think if you see a merge, as long as it's compatible, bring it in, right? ... let's not create this sort of massive recursive loop on this ... leave note if you start to see branches that are quite old ... that are not synchronized with dev, then make a note to that, because also the Google team should make sure that they always synchronize with dev as much as possible."
Rule: keepers land compatible ChatGPT work as soon as review and scan pass, without waiting to batch; a branch whose work is fully in dev is reported as done so its author deletes it or restarts from dev; a branch that falls well behind dev is noted in twins/branches.md and its author asked to merge dev. No ping-pong: one keeper fix round on the branch, then land.

## Merge as soon as reviewed and OK; check live (Dinis, 2026-12-12 ~23:41 UTC, cl-1.google.conductor gen 2's session)
Words: "always merge as soon as you view it and it's okay. Merge it because I would like to see it on the live website ... I would like to check it on the live websites." Also: Digital Me "is part of the health check now. Absolutely."
Rule: once the keeper has reviewed a change and its tests and checks pass, it lands on dev at once so Dinis can check it on the live site; cl-1.google.dev's review and cl-1.security.semgrep's scan run on the landed commit straight after, and any finding is fixed on dev. Each landing names what was and was not yet reviewed or scanned.
