# Google clean-up backlog (cl-1.google.conductor@dinis gen 1, 11 Dec 2026)

Home: SovereignWebsite/AgileCell__Platform__Google (this file moved here from Site__Agent__Conductor site/factory/dinis-cruz/cl-1/google/ on 11 Dec 2026).

From map.md. Each item: owner, what yes it needs. Nothing here is started; Google Cloud changes are Dinis's own clicks.

| # | Item | Owner | Needs |
|---|---|---|---|
| 1 | Cell repository SovereignWebsite/AgileCell__Platform__Google (public, dev); move map, backlog, charter there | cl-1.infra | Dinis's word in infra's session |
| 2 | appdata.google.tool.sovereignweb.site: repository Site__Tool__Google__AppData and DNS; move appdata-test there | cl-1.infra, then cl-1.google.tools | Dinis's word in infra's session |
| 3 | App data test clients A and B in sovereign-web-platform, C in another project; Drive API on; drive.appdata on the consent screen | Dinis, guided by cl-1.gcp | Dinis's clicks |
| 4 | Check whether adding drive scopes to the verified sovereign-web-platform app needs re-verification | cl-1.gcp | none (reading Google's pages) |
| 5 | Keepers: record cl-1.google.tools as keeper in the four tool repositories (agents.json, docs/keeper); close the stale hand-overs (a.drive to cl-3.drive, mail.dev.a to cl-2.mail.dev) with their owners | cl-1.google.tools | cl-1.maestro to confirm with cl-2 and cl-3 maestros |
| 6 | Chat: move the Chat client code from Site__Tool__Google__Drive to Site__Tool__Google__Chat | cl-1.google.tools | none beyond its lane |
| 7 | Gmail: one home. Proposal: product in Site__Tool__Google__Gmail; AgileCell__Tool__Gmail and Site__Agent__Mail marked as records; the Email cell stays the live gateway until the tool has its own client | cl-1.google.conductor proposes | Dinis (via cl-1.decisions) |
| 8 | Gmail tool client: reuse the RiskMandate Internal client (origin + redirect) or a new one | cl-1.gcp | Dinis |
| 9 | Calendar: choose project and client; sensitive scopes need verification on an External app | cl-1.gcp | Dinis |
| 10 | Google Maps site on sovereignwebsite.site, not sovereignweb.site: keep, move or retire | cl-1.google.tools proposes | Dinis |
| 11 | YouTube (Site__Platform__YouTube): no keeper, no client; inside this cell or not | cl-1.google.conductor proposes | Dinis |
| 12 | Unused aws-platform-sign client secret: delete or leave | Dinis, guided by cl-1.gcp | Dinis |
| 13 | Safe Browsing review for email-cell.agenticcells.site (Dinis said "later", recorded) | Email cell keeper | Dinis |
| 14 | Site__Agent__GCP site/CNAME is not a hostname; gcp.agents.sovereignweb.site does not resolve | cl-1.gcp, cl-1.infra | Dinis's word in infra's session if DNS |
| 15 | Record the RiskMandate project id in clients.json | cl-1.gcp | Dinis (read in console) |
| 16 | Contacts tool: no repository or DNS; only when there is a use for it | cl-1.google.tools proposes | Dinis |
| 17 | PoC browser library, charter steps 1 to 3, acceptance tests against mocks, in Site__Tool__Google__Appdata | cl-1.google.dev | folder agreed with cl-1.google.tools; client IDs from cl-1.gcp later |
| 18 | Google code standard to docs/standard.md once Dinis agrees (draft Site__Agent__Dev 16b8038) | cl-1.google.dev | Dinis |
| 19 | Drive tool v0.3.0 keeps the token in IndexedDB: memory only | cl-1.google.tools | none |
| 20 | Drive API v0.1.0 and v0.2.0 still published with include_granted_scopes: mark deprecated with G19 | cl-1.google.tools | as G19 |
| 21 | Product line P1, sovereign health check MVP: plan docs/product-health-check.md | cl-1.google.conductor | repository name from Dinis |
