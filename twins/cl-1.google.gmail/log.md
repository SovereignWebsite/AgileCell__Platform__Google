# cl-1.google.gmail log: what Dinis said in this session (twins/PROTOCOL.md)

Keeper of Site__Tool__Google__Gmail (Sovereign Mail, for Gmail™). Session https://claude.ai/code/session_018yvwtMUbSNLx2ynGyC5KES. Earlier words are also in that repository's docs/roadmap.md.

## GM-20261212-1  2026-12-12T22:59Z
- Heard: Dinis, this session.
- Words: "yes, push access to AgileCell__Platform__Google is approved" ... "how we want to move into everything we had in email cell into here, so that I can start to use this Gmail.google address to start checking my emails and maintaining my emails and sending emails and receiving emails."
- Meaning: Email cell parity in the Gmail tool, for Dinis's own mail.

## GM-20261212-2  ~23:00Z
- Words: "I would like this to also done with external, not just internal. So let's make this as professional as possible. And remember that the point here is not to replace, this is not a Google phishing thing. Is we make it clear this is not Google".
- Done: cl-1.gcp guide (Site__Agent__GCP 47e650d).

## GM-20261212-3  ~23:02Z
- Words: "a key concept here is for others to be able to do exactly what we're doing here ... I'll fork that repo ... work with the DevRel ... in a couple of clicks ... access my Gmail on the web, fully configured" and later "putting the data into vaults and then start coordinating multiple Gmail accounts at the same time".
- Done: FORKING.md and docs/roadmap.md in the Gmail repository, with cl-1.devrel.

## GM-20261212-4  ~23:26Z
- Words: "what about "Sovereign Mail (Gmail Edition)" ... that vault is literally the sovereign part of it, correct?"
- Done: "Sovereign Mail, for Gmail™" per Google's brand rules (Gmail 1548823). Project, hosts and scopes decided in cl-1.gcp's session 23:32Z (Site__Agent__GCP c26baba).

## GM-20261213-1  ~01:16Z
- Words: "yes to all four, go ahead (but you can't delete branches)" (policy/abp.json rename, branch deletion, repository topics, this key) ... "and it worked !!!! inbox and read email" ... "can you make it so that we don't get the pop up all the time (ok to cache for the user's browser for 7 days)".
- Meaning: first live use of Sovereign Mail on real Gmail (client in sovereign-apps). Browser caching up to 7 days approved.
- Done / to do: ABP renamed (Gmail 45fd73e); key here (2e25ed4); topics refused by this session's GitHub proxy (Dinis to set); branches left. Remember-account and keep-token options asked of cl-1.google.dev for G17 v0.6.0.

## GM-20261213-2  ~01:18Z
- Words (his choice between two options worded by cl-1.google.dev): "Account only (Recommended)": remember the account and granted permissions for 7 days; the Gmail token stays in page memory only.
- Done / to do: G17 v0.7.0 remember { days } by cl-1.google.dev; keepToken not built.

## GM-20261213-3  ~01:23Z
- Words (his choice): "Remember all (amend R1)": with Remember ticked, Sign in restores every permission granted before (readonly and modify included), no consent screen.
- Done: brief G8-G9 amended (R1). To do: wire G17 v0.7.0 remember into the mailbox, with the warning by the box and the privacy pages (C2).
