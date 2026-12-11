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
