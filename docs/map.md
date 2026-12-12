# Google services map | 12 December 2026

This update reconciles the [platform board](https://github.com/SovereignWebsite/AgileCell__Platform__Google/blob/3232a3b92e12751d3bdaa7fb6f1cf63926da271a/board.json) at `3232a3b` with the product and tool repositories. The original 11 December inventory follows unchanged. The checks cover repository contents. They do not establish whether a DNS record, consent screen or Google account works.

## What changed

| Work | Current evidence | Next check |
| --- | --- | --- |
| Platform | The [charter](https://github.com/SovereignWebsite/AgileCell__Platform__Google/blob/f0f441ab08cd23bdbf464e856bb94f403cc5cd1c/docs/charter.md) and [backlog](https://github.com/SovereignWebsite/AgileCell__Platform__Google/blob/3232a3b92e12751d3bdaa7fb6f1cf63926da271a/backlog.json) are in this cell. The board has 22 cards, with 5 in progress, 15 to do and 2 done. | Match any status change to its owner's record. |
| Appdata, G2 and G3 | The [Appdata repository](https://github.com/SovereignWebsite/Site__Tool__Google__Appdata/blob/0367c5c23f321c7822f7ec3a2b43a21a90df94ce/site/CNAME) names `appdata.google.tool.sovereignweb.site`. The shared library shipped under G17. | Confirm the [isolation experiment](https://github.com/SovereignWebsite/Site__Agent__GCP/blob/5b6234f415032af20a9e0fdb79b70d3ad470aac0/site/factory/dinis-cruz/cl-1/gcp/appdata-test/README.md) at the intended host. Record what two clients in one project and a control in another can see. The library release alone does not answer this. |
| Contacts, G16 | The [Contacts repository](https://github.com/SovereignWebsite/Site__Tool__Google__Contacts/blob/c02c5f2d38af6b9317a3b2969bef5beefd62bdaf/site/CNAME) exists. Its CNAME file at `c02c5f2` still contains a GitHub Pages project path. | Verify the dedicated hostname and HTTPS with infrastructure. Leave the card open pending evidence. |
| Shared library, G17 and G22 | G17 shipped v0.1.0. The [v0.1.1 release](https://github.com/SovereignWebsite/Site__Tool__Google__Appdata/blob/0367c5c23f321c7822f7ec3a2b43a21a90df94ce/site/api/v0/v0.1/v0.1.1/notes/release.md) adds bounds to key recovery. | Pin the [manifest](https://github.com/SovereignWebsite/Site__Tool__Google__Appdata/blob/0367c5c23f321c7822f7ec3a2b43a21a90df94ce/site/api/v0/v0.1/v0.1.1/manifest.json) for the release under test. The [review record](https://github.com/SovereignWebsite/Site__Platform__Semgrep/blob/afc61fba462df7f6dd5f7e7268bebf5a69d914af/case-studies/google-cell/README.md) confirms the fix at `0367c5c`. The earlier v0.1.0 remains published. The owner can reconcile G22. |
| Health Check, G21 | Both the [product cell](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check/blob/74fb6ead13bb52f56c8612d820ce302c1386f409/docs/plan.md) and [template](https://github.com/SovereignWebsite/Site__Template__Health-Check/tree/b759b1a0a023b9991edc16facd09ad39b6c8e14a) exist. Use the product cell's `docs/plan.md`. The [configuration](https://github.com/SovereignWebsite/Site__Template__Health-Check/blob/b759b1a0a023b9991edc16facd09ad39b6c8e14a/site/js/config.js) still selects demo mode. | Follow [H5, H9, H14 and H15](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check/blob/74fb6ead13bb52f56c8612d820ce302c1386f409/backlog.json) in the product backlog. Demonstrate recovery using only synthetic answers. |
| Drive, G19 and G20 | The [Drive tool](https://github.com/SovereignWebsite/Site__Tool__Google__Drive/blob/e22518e86e65951d931975fabc1e132880a32ac1/api-src/base.mjs) and the Appdata library have separate release lines. The platform requires memory-only access tokens. | Have the keeper confirm the Drive change and the notices on the two older releases. |

## Permissions by use case

[H18](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check/blob/74fb6ead13bb52f56c8612d820ce302c1386f409/docs/google-client-setup.md) records Dinis's decision to use the existing `sovereign-web-platform` project and keep its branding. Health Check gets its own client for `https://health-check.template.sovereignweb.site`. The client configuration is a separate step.

The [approved permission classes](https://github.com/SovereignWebsite/AgileCell__Platform__Google/blob/f0f441ab08cd23bdbf464e856bb94f403cc5cd1c/docs/charter.md) follow the [GCP proposal](https://github.com/SovereignWebsite/Site__Agent__GCP/blob/5b6234f415032af20a9e0fdb79b70d3ad470aac0/site/factory/dinis-cruz/cl-1/gcp/notes/2026-12-12__permission-classes.md). Keep `sovereign-web-platform` limited to non-sensitive scopes. Use the internal RiskMandate project for Gmail, Calendar, Contacts and Chat with riskmandate.ai accounts. Consider a separate external project only when Gmail must serve outside users.

### Suggested implementation steps

1. **Health Check.** Ask for identity on sign-in. Request `drive.appdata` and `drive.file` only when the person saves or opens history. Confirm the same account after the grant and before any file access.
2. **CRM.** Keep sign-in and the CRM's own files separate from email. A person who declines mail access should still be able to use their records.
3. **Gmail.** Choose the client for the tool’s own origin within the internal project. Request sending only on a deliberate send action. Treat reading mail as a separate decision. Keep Gmail permissions out of Health Check.

## Proposed acceptance test

Use one synthetic response. Verify that a second browser can reopen the original sheet and recover all 18 values with their types. A failed unlock must leave the row intact. A different account must see no prior history. A retry after a lost reply must leave one row. Record counts and revisions only. Keep sharing and real health data out of this proof.

## Original inventory

# Google services map (cl-1.google.conductor@dinis gen 1, read 11 Dec 2026 14:26 UTC)

Home: SovereignWebsite/AgileCell__Platform__Google (this file moved here from Site__Agent__Conductor site/factory/dinis-cruz/cl-1/google/ on 11 Dec 2026).

Read only: shallow dev clones, GitHub search, curl and getent from this session. Nothing in Google Cloud was read or changed. "Recorded" means taken from an agent's record, not checked here. Client IDs are public; no secret is recorded. Clean-up items are in backlog.md.

## Google Cloud projects and OAuth clients
| Project | Audience | Client (public ID) | Origin | Scopes and flow | Used by |
|---|---|---|---|---|---|
| sovereign-web-platform (374618197906) | External, in production, branding verified 7 Dec (recorded, Site__Agent__GCP cl-2/gcp/clients.json) | aws-platform: 374618197906-2c9maqqsu96dc63pk3uhbjog157j4nom | https://aws.platform.sovereignweb.site | openid, email, profile; Google ID tokens, then AWS STS; AWS roles trust it with aud and sub pinned | Site__Platform__AWS 2b047f4 site/config.js:8; Site__Agent__AWS PoC 6 |
| sovereign-web-platform | as above | aws-platform-sign: 374618197906-1r020e1s6eah5sf4msscvhqp28p716no | https://aws.platform.sovereignweb.site | signing only; trusted by no AWS role; an unused client secret exists (recorded) | Site__Platform__AWS site/config.js:13 |
| sovereign-web-platform | as above | PoC client, chosen by Dinis 13:19Z 11 Dec: not created | to be given | openid, email, profile, drive.appdata, drive.file (all non-sensitive) | the cell's PoC (charter.md) |
| RiskMandate (project id not recorded) | Internal, riskmandate.ai Workspace only (recorded) | email-cell-browser: 235486550409-67qqf0j65poc62fbm2in7jbceci3sv5k | https://email-cell.agenticcells.site, redirect /app/connect.html | implicit token flow; gmail.metadata, gmail.readonly, gmail.modify, gmail.send, each on its own button | AgenticCells__Cell__Email 92bb7de src/app/oauth.js:7 |

Not made yet (empty slots in code): Drive tool (clientId, apiKey, appId), YouTube (client_id), Google Maps (googleMapsKey), appdata-test clients A, B, C, Calendar (project undecided), the v3.1 admin client for roles.aws.platform (planned, recorded).

## Sites and repositories
| Repository @ dev (last commit) | What | Keeper (as its files say) | Host | Live |
|---|---|---|---|---|
| SovereignWebsite/Site__Tool__Google__Gmail @38b8567 (1 Dec) | Gmail tool, demo on synthetic mail | mail.dev.a, handed to cl-2.mail.dev 26 Nov | gmail.google.tool.sovereignweb.site | 200, demo only, no client |
| SovereignWebsite/Site__Tool__Google__Calendar @16ef420 (1 Dec) | Calendar tool, read-only first, demo | b.calendar, waiting on Dinis for a client | calendar.google.tool.sovereignweb.site | 200, demo only, no OAuth code |
| SovereignWebsite/Site__Tool__Google__Chat @a61be32 (1 Dec) | "Google Chat for any website": seed only | none named | chat.google.tool.sovereignweb.site | 200, seed |
| SovereignWebsite/Site__Tool__Google__Drive @1ff5fbd (1 Dec) | Drive browser; also holds the Chat client code (api-src/chat.mjs, chat-staging/) | a.drive, handing over to cl-3.drive (25 Nov) | drive.google.tool.sovereignweb.site | 200, empty client slots |
| (none) | Contacts tool | none | contacts.google.tool.sovereignweb.site | does not resolve |
| (none; files in Site__Agent__GCP cl-1/gcp/appdata-test 5e26c74) | App data test | cl-1.gcp | appdata.google.tool.sovereignweb.site | does not resolve |
| SovereignWebsite/Site__Google-Maps @87bb3a0 (1 Dec) | Directions demo | sites.b | google-maps.sovereignwebsite.site (note the domain: sovereignwebsite.site, not sovereignweb.site) | 200, no key |
| SovereignWebsite/Site__Platform__YouTube @52b5536 (1 Dec) | YouTube manage and publish | none named | youtube.platform.sovereignweb.site | 200, no client |
| SovereignWebsite/Site__Platform__AWS @2b047f4 (11 Dec) | AWS in the browser, Google sign-in then STS | aws.c (agents.json); cl-2 AWS cell | aws.platform.sovereignweb.site | 200, live with Dinis's sign-in (recorded) |
| SovereignWebsite/Site__Platform__AWS__Roles @07bc3f0 (8 Dec) | AWS roles site (planned admin client) | not read | roles.aws.platform.sovereignweb.site | 200 |
| AgenticCells/AgenticCells__Cell__Email @92bb7de (23 Nov) | Email cell: Gmail gateway, live v0.1.52 | cell.email | email-cell.agenticcells.site | 200; Safe Browsing flagged it 21 Nov (recorded) |
| SovereignWebsite/AgileCell__Tool__Gmail @76ca955 (3 Dec) | Record cell for the Gmail tool, "forming" | lead cl-4.gmail, maintainer conductor.c | gmail.tool.cells.sovereignweb.site | 200 |
| SovereignWebsite/Site__Agent__Mail @339b98f (4 Dec) | Mail agents' site | cl-8.mail.gmail, a leaver | mail.agents.sovereignweb.site | 200 |
| SovereignWebsite/Site__Agent__GCP @b1692d5 (11 Dec) | GCP agents' home: cl-1.gcp (live), cl-2.gcp (archived 8 Dec) | cl-1.gcp | CNAME holds "sovereignwebsite.github.io/Site__Agent__GCP", not a hostname; gcp.agents.sovereignweb.site does not resolve | see backlog |
| SovereignWebsite/AgileCell__Platform__Google | suggested cell repository | | | does not exist |

Repositories the search did not find: Site__Tool__Google__Contacts, Site__Tool__Google__AppData, Site__Platform__Google, AgileCell__Platform__Google.

## Duplicated
1. Chat: client code lives in the Drive repository; the Chat repository is a seed (Drive docs/chat-plan.md:3 says it moves when the Chat repository exists, which it now does).
2. Gmail in four places: the tool (Site__Tool__Google__Gmail), its record cell (AgileCell__Tool__Gmail), the agents' site (Site__Agent__Mail) and the live Email cell, which holds the only working Gmail client; signoff.mjs is a byte-identical copy (recorded).
3. Drive app data planned twice: the Drive tool and the appdata host, both on sovereign-web-platform.

## Stale
- No commit since 1 Dec: the four tool sites, Google Maps, YouTube. AgileCell__Tool__Gmail 3 Dec, Site__Agent__Mail 4 Dec, Email cell 23 Nov.
- Keepers gone or handing over: Gmail (handed to cl-2.mail.dev), Drive (handing to cl-3.drive), Mail (leaver); Chat and YouTube name none. Today's keeper of the tool sites is cl-1.google.tools (start prompt); their files do not say so yet.
