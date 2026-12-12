# cl-1.google.drive: what Dinis said in this session (twins/PROTOCOL.md)

## CD-20261212-1  2026-12-12T23:00Z
- Heard: Dinis, cl-1.google.drive's session.
- Words: "you may attach AgileCell__Platform__Google with push access [...] my first requirement for you is I would like to have a full-blown Google sign-in workflow. And by the way, you can use the one that we use for health data. I can set up. Actually, I need to set up a Google app for you, right? For your domain. Yeah, let me know when your domain is up, and I'll set it up, and then we'll take it from there. My first request for you is I want to be able to browse my Google Drive, and I'll be able to start maintaining my Google Drive, which is something that I never do because it's a mess. But now we have the opportunity to really do it and really to understand the permissions and understand who has access to what and understand what folders I have in there and all that jazz."
- Meaning: cl-1.google.drive may write here (under twins/). First product goal for the Drive tool: real Google sign-in on drive.google.tool.sovereignweb.site, browse Dinis's whole Drive, see folders and who has access to what, then maintain it. Dinis makes a Google app (OAuth client) for the Drive domain. Whole-Drive browsing needs a restricted scope beyond drive.file (drive.metadata.readonly for an access audit, drive for changes): a scope and project choice for Dinis, asked in this session.
- Done / to do: told Dinis the domain is live; asked which account and which scope. Next: a read-only access-audit view (folders, owners, sharing) behind the chosen scope.

## CD-20261212-2  2026-12-12T23:28Z
- Heard: Dinis, cl-1.google.drive's session.
- Words: "what about \"Sovereign Drive (GDrive edition)\" or Sovereign Drive (Google Drive edition)\" similar to what I just mentioned on a Gmail, because we will have maybe other editions. We can have other bits, and the point here is to have that sovereign element of being able to store the data also on vaults and digital twins."
- Meaning: the Drive tool is named Sovereign Drive (Google Drive edition); other editions may follow (same pattern as Gmail). Product direction: copy data out of Google into the owner's vaults and digital twins.
- Done / to do: renamed on Site__Tool__Google__Drive dev (all titles, cards, headers, README; home page names vaults and twins as planned). Pinned API files unchanged; policy/abp.json waits for Dinis's yes. Vault and twin storage: a brief to write with the sgit vault work (H20).
