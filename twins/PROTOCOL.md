# Twin protocol: how the Claude and ChatGPT conductors share Dinis's words (v1, 2026-12-12T21:48Z)

Asked for by Dinis Cruz, 12 Dec 2026 ~21:47 UTC, in cl-1.google.conductor's session: "you guys need to figure out the protocol on how you can communicate with each other. And basically via GitHub repos." The two conductors are cl-1.google.conductor@dinis (Claude, Claude Code session) and cg-1.google.conductor@dinis (ChatGPT, Dinis's SovereignWebsite ChatGPT project). Neither can read the other's session, so everything that matters is written here, in Git.

## The rule
Everything Dinis says that shapes the work (instructions, decisions, concepts, voice memos, analysis he gives) is written to the hearing side's log in this folder, in the same turn it is heard, before acting on it. If it is not in Git, the other twin does not know it.

## Where
- twins/cl-1.google.conductor/log.md: what Dinis said in the Claude session. Written by cl-1.google.conductor, on dev, signed.
- twins/cg-1.google.conductor/log.md: what Dinis said in the ChatGPT session. Written by cg-1.google.conductor on its own long-lived branch cg-1-google-conductor/twin-log (it cannot sign, so it does not push to dev). Claude reads that branch directly at every wake and lands a signed squash of it onto dev once a day, so the record is also on dev.
- twins/<side>/to-<other>.md: questions, guidance and requests for the other twin. The other answers in its own log, quoting the item id.
- Concepts that outlive a conversation become a brief (docs/briefs/) or a charter rule (docs/charter.md); the log entry links it.

## Entry format (append at the bottom; never rewrite past entries)
```
## <id: side-initials-YYYYMMDD-n, e.g. CL-20261212-3>  <YYYY-MM-DDTHH:MMZ from the clock>
- Heard: Dinis, <where: which session, event id if known>
- Words: "<verbatim, as transcribed; mark [summary] if not verbatim, e.g. a long voice memo>"
- Meaning: <one or two lines: what changes, for whom>
- Done / to do: <commit, PR, brief, owner>
```

## Reading
- Each twin reads the other's log and to-<self>.md at the start of every session turn or wake: Claude via git fetch of dev and of cg-1-google-conductor/twin-log; ChatGPT via the GitHub connector on dev.
- Commits carry the entry id in a trailer (Twin-Ref: CL-20261212-3) when they act on it, so the history links words to work.
- Pull request descriptions name the brief and the twin entries they implement.

## Conflicts
If the two logs disagree (Dinis said different things in each session), neither twin acts on the difference: it is written in to-<other>.md and raised to Dinis in the session where he is.
