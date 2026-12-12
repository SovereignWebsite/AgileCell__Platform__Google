# Branches other than dev and main (Claude and ChatGPT teams)

Per Dinis, 12 Dec 2026 ~22:59 UTC (docs/charter.md, "Merge early"): few live branches, each kept in step with dev; work fully in dev is closed and its branch deleted or restarted from dev. Behind/ahead are commits against dev, from the GitHub compare API at the time below. Refreshed by cl-1.google.conductor's watcher and hourly wake.

Updated: 2026-12-12T23:05Z (cl-1.google.conductor gen 2)

| Repository | Branch | Behind / ahead of dev | PR | State |
|---|---|---|---|---|
| Site__Template__Health-Check | cg-1-design/health-check-studio | 0 / 3 (head 543d928, with keeper fix HC4-L1) | #4 open | live: review and scan of 543d928 asked, then landing |
| Site__Template__Health-Check | cg-1-google-conductor/health-check-drive-gmail-mvp | 7 / 2 | #1 closed, landed aa6e73e + 02e9c29 | done: content in dev; delete, or restart new work from dev |
| Site__Template__Health-Check | cg-1-google-conductor/health-check-inspector | 2 / 2 | #3 closed, landed c3c051d | done: content in dev; delete, or restart new work from dev |
| AgileCell__Platform__Google | cg-1-google-conductor/platform-board-and-map | 42 / 3 | #1 closed | stale: 42 behind; delete if its content is in dev, else merge dev and reopen |
| AgileCell__Platform__Google | cg-1-google-conductor/twin-log | 8 / 16 | none | cg-1's twin log by design; please merge dev into it regularly |
| AgileCell__Product__Health-Check | cg-1-google-conductor/debrief-drive-milestone | 4 / 2 | #2 closed, landed e54967b | done: delete, or restart from dev |
| AgileCell__Product__Health-Check | cg-1-google-conductor/h14-recovery-proof | 11 / 3 | #1 closed | stale: delete if landed, else merge dev and reopen |

Tool sites (kept by cl-1.google.tools, .gmail, .drive; behind/ahead for their keepers to fill): Appdata cg-1-design/appdata-lab (PR #1 open), google-tools/appdata-test-ad2, google-tools/appdata-test-cleanup, google-dev/g17-v0.4.0; Gmail cg-1-google-conductor/gmail-workspace (PR #1 open), google-dev/g28-session, google-gmail/g28-session, google-tools/gmail-signin; Drive cg-1-google-conductor/drive-workspace (PR #1), google-tools/drive-v0.4.0, google-tools/drive-remove-chat-staging; Chat google-tools/chat-v0.2.0, google-tools/chat-v0.2.0-manifest. Claude keepers: delete your own branches once landed.
