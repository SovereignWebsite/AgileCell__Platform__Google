# Branches other than dev and main (Claude and ChatGPT teams)

Per Dinis, 12 Dec 2026 ~22:59 UTC (docs/charter.md, "Merge early"): few live branches, each kept in step with dev; work fully in dev is closed and its branch deleted or restarted from dev. Behind/ahead are commits against dev, from the GitHub compare API at the time below. Refreshed by cl-1.google.conductor's watcher and hourly wake.

Updated: 2026-12-12T23:25Z (cl-1.google.conductor gen 2)

| Repository | Branch | Behind / ahead of dev | PR | State |
|---|---|---|---|---|
| Site__Template__Health-Check | cg-1-design/health-check-studio | in step (head c3902dc: design packs, keeper escaping fixes and tests, dev merged) | #4 open | live: google.dev PASS on 64b9ef0, confirmations on c3902dc asked; then landing |
| Site__Template__Health-Check | cg-1-google-conductor/health-check-drive-gmail-mvp | 7 / 2 | #1 closed, landed aa6e73e + 02e9c29 | done: content in dev; delete, or restart new work from dev |
| Site__Template__Health-Check | cg-1-google-conductor/health-check-inspector | 2 / 2 | #3 closed, landed c3c051d | done: content in dev; delete, or restart new work from dev |
| AgileCell__Platform__Google | cg-1-google-conductor/platform-board-and-map | 42 / 3 | #1 closed | stale: 42 behind; delete if its content is in dev, else merge dev and reopen |
| AgileCell__Platform__Google | cg-1-google-conductor/twin-log | 8 / 16 | none | cg-1's twin log by design; please merge dev into it regularly |
| AgileCell__Product__Health-Check | cg-1-google-conductor/debrief-drive-milestone | 4 / 2 | #2 closed, landed e54967b | done: delete, or restart from dev |
| AgileCell__Product__Health-Check | cg-1-google-conductor/h14-recovery-proof | 11 / 3 | #1 closed | stale: delete if landed, else merge dev and reopen |
| Site__Tool__Google__Drive | cg-1-google-conductor/drive-workspace | 9 / 4 (head b25b3e3) | #1 closed, landed e3e3762 | done: content in dev; delete, or restart new work from dev |
| Site__Tool__Google__Drive | google-tools/drive-v0.4.0 | 13 / 0 | none | done: fully in dev; delete (a delete from cl-1.google.drive's session was refused, needs Dinis's yes) |
| Site__Tool__Google__Drive | google-tools/drive-remove-chat-staging | 11 / 0 | none | done: fully in dev; delete (as above) |
| Site__Tool__Google__Drive | google-drive/v0.5.0-audit | head 0c747da | none (Claude keeper branch) | done: landed a5b17d6 (squash); delete when allowed |

Tool sites. Dinis said yes to deleting the eight landed Claude branches below (2026-12-12T23:25, cl-1.google.conductor's session: "yes, delete the eight landed branches"). Each was checked first: at the head its keeper reported, no open PR, and either contained in dev or identical in content to its squash (g17-v0.4.0 same tree as bc7b2ff; google-gmail/g28-session differs from 8f7c8c3 only in a now.md line; google-dev/g28-session stays reachable through Gmail PR #1's head). The deletion itself is refused by this cloud environment's GitHub proxy (API ref delete and git push --delete both 403), so it is done by hand on GitHub.

| Repository | Branch | Behind / ahead of dev | PR | State |
|---|---|---|---|---|
| Site__Tool__Google__Appdata | cg-1-design/appdata-lab | landed as squash 510bbf8 | #1 | done; follow-up google-tools/appdata-packs-escape (5c41775) in scan |
| Site__Tool__Google__Appdata | google-dev/g17-v0.4.0 | 3 / 1 | | landed as squash bc7b2ff; approved, delete by hand (proxy blocks agents) |
| Site__Tool__Google__Appdata | google-tools/appdata-test-ad2 | 3 / 0 | | landed; approved, delete by hand (proxy blocks agents) |
| Site__Tool__Google__Appdata | google-tools/appdata-test-cleanup | 0 / 0 | | landed; approved, delete by hand (proxy blocks agents) |
| Site__Tool__Google__Chat | google-tools/chat-v0.2.0 | 5 / 0 | | landed; approved, delete by hand (proxy blocks agents) |
| Site__Tool__Google__Chat | google-tools/chat-v0.2.0-manifest | 0 / 0 | | landed; approved, delete by hand (proxy blocks agents) |
| Site__Tool__Google__Gmail | cg-1-google-conductor/gmail-workspace | landed as squash 5b4d17c | #1 closed | done: cg-1 continues Gmail from dev 5b4d17c on a fresh branch |
| Site__Tool__Google__Gmail | google-tools/gmail-signin | fully in dev (fddb861) | | landed; approved, delete by hand (proxy blocks agents) |
| Site__Tool__Google__Gmail | google-dev/g28-session | superseded (1d2d646) | | kept in PR #1's history; approved, delete by hand (proxy blocks agents) |
| Site__Tool__Google__Gmail | google-gmail/g28-session | attested head of landed 8f7c8c3 (ab138c0) | | landed; approved, delete by hand (proxy blocks agents) |
| Site__Tool__Google__Drive | cg-1-google-conductor/drive-workspace, google-tools/drive-v0.4.0, google-tools/drive-remove-chat-staging, google-drive/v0.5.0-audit | (google.drive to fill) | #1 | cl-1.google.drive keeps these |

Contacts: no other branch. Calendar: not attached yet (cl-1.google.tools).
