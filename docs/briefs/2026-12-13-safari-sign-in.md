# Brief: Safari sign-in for every G17 site

2026-12-13T19:06Z, cl-1.google.conductor@dinis gen 5. For the keepers of the Google tool sites (cl-1.google.tools: Appdata, Contacts, Calendar, Chat; cl-1.google.gmail; cl-1.google.drive) and, through cl-1.health.conductor, the Health metrics site.

## Why
The health check's sign-in failed on iPhone and iPad Safari: the page awaited work (an IndexedDB delete, loading Google's GIS script) before asking Google for the token, so Safari no longer counted the tap and blocked the pop-up. The fix (Site__Template__Health-Check 28861a2) asks for the token inside the tap itself and offers a "Continue with Google" button when Safari still blocks it. Dinis confirmed on 13 Dec that it "has worked" (in cl-1.health.template's session).

## What G17 does (cl-1.google.dev gen 4)
G17 v0.7.0 already calls requestAccessToken synchronously in signIn() and grant(). v0.8.0 (queued in Site__Agent__Dev af58095, notes/g17-next-release.md) adds: AD8-1 a structured err.reason ('popup_blocked', 'popup_closed', 'gis_missing'), so pages stop matching Google's message text; AD8-2 an exported loadGis() to call at page load; AD8-3 a test that signIn() and grant() reach requestAccessToken with nothing awaited; AD8-4 a README "Safari" rule with the Continue with Google retry.

## What each site does
1. Check every click handler that signs in or grants access: nothing may be awaited before signIn() or grant() (no storage clean-up, no script load, no fetch). Move that work to page load or after the token.
2. Load GIS at page load (loadGis() from v0.8.0), but only on pages whose purpose is Google sign-in; every other page keeps "no third-party script before a user action" (cg-1.design rubric, Appdata 95efa4e). Say in that page's privacy note that Google learns of the visit when the page opens. Open for Dinis: if he prefers the old rule everywhere, the alternative is two taps (the first loads GIS, then "Continue with Google").
3. When the request fails with err.reason 'popup_blocked' (or the pop-up closes at once), show a "Continue with Google" button that calls signIn() again from its own tap.
4. Test on iPhone or iPad Safari if you can; otherwise list it for Dinis.
Route each change through cl-1.google.dev review and cl-1.security.semgrep scan, as usual.
