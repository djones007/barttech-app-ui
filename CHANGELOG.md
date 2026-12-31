# Changelog

All notable changes to this project are documented here. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) — grouped by date, newest first. Entries use **Added** (new features), **Changed** (behavior changes), **Fixed** (bug fixes), **Removed** (deleted features).


## [2026-12-31] Security updates for build tools

### Fixed
- `js-yaml` 4.3.2 to 4.3.3 (GHSA-2xrw-5p2q-h55j, high), `minimatch` 3.1.5 to 3.1.5, `@isaacs/nonrecursive-glob-match` 1.1.0 to 1.1.13 (GHSA-69rp-mmxg-f33g, GHSA-w4g8-mp59-hhc3, medium). Linter and build tools only. The minimum versions in `overrides` are raised.

## [2026-12-23] — LeftNav: optional prefetch on intent

### Added
- `prefetch="intent"` on `LeftNav`: rows are fetched when a mouse, finger or keyboard focus reaches them instead of all at once on every page load, and a thin bar shows from the click until the page arrives. Default `"auto"` is unchanged.

## [2026-12-23] Security: semver 7.8.6 / 6.3.2 (GHSA-rfgr-cjwv-66j6)

### Fixed
- Lockfile only, dev dependencies.

## [2026-12-20] — LeftNav: phone tap targets are at least 32px

### Fixed
- The app name in the phone top bar was 20px tall and the menu's close button 28px. Both are now 32px. Desktop is unchanged.

## [2026-12-09b] — Security: Aikido weekly sweep 2026-W50 lockfile refresh

### Fixed
- Transitive dependencies refreshed in the lockfile only (no direct dependency or code change), from the Aikido + Socket weekly sweep: `brace-expansion` GHSA-6jwq-xf8q-xcwh (high, unbounded expansion DoS).
- Changes: `brace-expansion` 1.1.21 → 1.1.22; `brace-expansion` 5.0.13 → 5.1.4.
- `npm audit` after the change: 0 high, 0 critical. Fix Engine 433c7497 (brace-expansion).

## [2026-12-09] — minimatch bump (GHSA-3924-r96c-gp9w)

### Fixed
- minimatch 11.0.8/11.0.9 → 11.0.12 in `package-lock.json` (lockfile-only; patched in 11.0.10), override floor raised to ^11.0.10. Fix Engine issue 6450f653.

## [2026-12-01] — cross-spawn 7.0.6 → 7.1.2 (GHSA-ghv9-86vm-4v8m)

### Fixed
- **`cross-spawn` bumped to 7.1.2 in `package-lock.json`** (dev dependency via ESLint; Windows-only command-injection advisory GHSA-ghv9-86vm-4v8m, affected 7.0.0–7.0.6). Lockfile-only change, no code or production-dependency change. Fix Engine e9e3f58b / 7ab6110a.

## [2026-11-29] — web-core CI pin bumped to `bf79a8c`

### Changed
- **`@barttech/web-core` CI pin bumped to `bf79a8c`** (from `7872a16`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `bf79a8c` — build(deps-dev): bump the all-dependencies group across 1 directory with 5 updates (#25)
- `76d7f64` — validation.test: lint disable for fresh require (#38)
- `0684ff0` — siteLock: shared signed site-lock cookie token (estate issue 82e6f187) (#37)
- `5d8c0cd` — sentryNoise: drop injected src/preload/document.js canPlayType recursion (#36)
- `54148f4` — web-core gates: follow helper-wrapped primary writes, /cron/ no longer a blanket webhook skip, unreadable files fail (b4bd94c4) (#35)
- `870cd28` — Merge pull request #34 from djones007/fx/2026-11-24-web-core-limiter
- `0d5620e` — web-core: shared rate limiter (durable RPC + pruned sliding window); gates require sanitiser call, await, more success shapes (b4bd94c4)
- `3c102e6` — bartmailOptin: stop lifting suppressions on form submit; gates fail when they check nothing (b4bd94c4) (#33)
- `b2bd655` — vercel-ignore: optional BUILD_PREVIEW_TAG skips repeat preview builds
- `668c6ed` — bartmailOptin: trim + lowercase email before lookup/insert
- `8ec8fa7` — Dependencies: bump minimatch override to ^11.0.7 (GHSA-cf2h-pxjq-68xw)
- `bacba9c` — Add check-foreign-service-key gate (d74fff61)
- `e1f58cb` — bartmailTrigger: report duplicate (already-handled eventId) (#32)
- `a7ce5af` — bartmailTrigger: start or stop a lifecycle sequence by declared tag (#31)
- `e1d16dc` — bartmailOptin: name the tag writer (applied_by 'web') (#30)
- `9b042a2` — Merge pull request #29 from djones007/fix/2026-11-07-purchase-contact-retry
- `e6cf00b` — bartmailPurchase: retry 404 Contact not found (parallel optin race)
- `81e33b1` — metaCapi: accept pre-hashed identity (hashedUserData)
- `9a8be00` — lighthouse-gate: a budget breach must reproduce across confirm rounds (shared-runner TBT noise)
- `d1bd685` — Clear minimatch Dependabot advisories via npm overrides (GHSA-g3hv-75wg-m249)
- `7898efb` — vercel-ignore: optional BUILD_ONLY_REF and BUILD_SKIP_PATHS
- `c1b2769` — Prepaid redeem: public-host check and optional allowlist; weekly dependency audit (#28)
- `e577540` — Tests: neutral fixtures and generic comments (#27)
- `aa4ec36` — Public hygiene: match separator variants; remove leaks the old gate missed
- `548b6d6` — sentryNoise: drop server-action scanner probes (#24)
- `3a027bb` — bartmailMarkRefunded: stamp purchases.refunded_at on a full refund (#23)
- `96a04b4` — sentryNoise: drop Meta iOS in-app browser injected-script throws (#22)
- `9741441` — sentryNoise: drop Meta iOS in-app-browser window._META.IABInnerFrame throws (#21)
- `16231b3` — bartmailEvent: occurredAt, dedupeKey, source + bartmailEventResult
- `18c238a` — sentryNoise: drop Google app (iOS) in-app browser injected-script throws (#20)
- `ea2b6c0` — pageEvents: drop import server-only (golden rule 5, Fix Engine b8461f49) (#19)
- `9088ddf` — Security: bump sanitize-html to 2.18.1 (Dependabot GHSA-x3q4-9hxx-gx8m and 2 more)
- `f099022` — check-sentry-instrumentation: fail when environment is set from NODE_ENV alone (Fix Engine f560d9c5) (#18)
- `e9409f9` — CHANGELOG: palette contrast gate, metaCapi server-only removal and tests
- `87a1387` — metaCapi: drop import server-only (golden rule 5) and add metaCapi.test.ts (CC 30336d7f)
- `242d133` — Add palette contrast gate: static WCAG check for hardcoded colour pairs (CC 7e8f23d2)
- `a4e86c4` — Add migration grants gate: new public tables must GRANT to service_role

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-11-18] — Security: next 16.4.1 to 16.4.6 (dev dependency)

### Fixed
- Bumped the `next` dev dependency from 16.4.1 to 16.4.6, clearing the Aikido-reported Next.js CVEs fixed in 16.4.5 (including High CVE-2026-119790). Found by the estate-wide sweep; Aikido does not scan this repo. Lint, typecheck and tests pass.

## [2026-11-16] — Security: minimatch override (dev dependency)

### Fixed
- Overrode the `minimatch` under `@typescript-eslint/typescript-estree` to ^11.0.1, clearing Dependabot GHSA-g3hv-75wg-m249 (globparts DoS, affects 7.0.0 to 11.0.0). Dev-only; lint, typecheck and 20 tests pass, `npm audit` reports 0 vulnerabilities.

## [2026-11-15] — Security: next 16.3.8 to 16.4.1 (dev dependency)

### Fixed
- Bumped the dev-only `next` to 16.4.1, clearing four critical Dependabot alerts (unauthenticated RCE in `use cache` typed arrays and in Image Optimization with SVG). The library ships no server; typecheck, lint and 20 tests pass.

## [2026-11-03] — LeftNav: one tap opens a row on touch screens

### Fixed
- Row tooltips now open only for a real mouse (`onPointerEnter` with `pointerType === "mouse"`). A touch tap fired a synthetic `mouseenter` that added the tooltip, and iOS Safari treated that tap as a hover and dropped the click, so every row with a description needed two taps on a phone. Keyboard focus still shows the tooltip; touch users still have the "What's this?" switch.

## [2026-10-30b] — LeftNav: section headings

### Added
- `NavSectionItem` (`kind: "section"`): a plain heading with a top rule, so a long sidebar reads as labelled blocks. Optional: apps that send none look the same.

## [2026-10-30] — LeftNav: row descriptions

### Added
- `description` on links, group children and groups. Shows as a tooltip on hover and keyboard focus. Any description also adds a "What's this?" switch above the nav that prints them under the rows, because touch screens have no hover. Optional: a nav with no descriptions looks and behaves as before.

## [2026-10-22] — Dictation (mic button) for text fields

### Added
- `Dictate.tsx`: `useDictation`, `DictateButton`, `DictateStatus`. Browser Web Speech dictation (en-GB, continuous, tap to start/stop, interim words shown outside the field, appended at the end, respects `maxLength`). Hidden where unsupported (Firefox); plain note if the microphone is denied. No dependency.
- `dictation.ts` pure helpers (`appendDictation`, `remainingChars`, `dictationErrorMessage`) with unit tests wired into `npm test`.

### Changed
- `BugReportButton`: mic button beside "What went wrong?" and "What did you expect?".

## [2026-10-20] — web-core CI pin bumped to `7872a16`

### Changed
- **`@barttech/web-core` CI pin bumped to `7872a16`** (from `6197672`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `7872a16` — icon gate: refuse the default Vercel favicon
- `c986e79` — bartmail: surface brand lookup errors instead of reporting 'brand not found' (Fix Engine 2542e82e)
- `bb3b1e6` — pageEvents: send utm_content and utm_term (which ad sent the visitor)
- `e96c5db` — CHANGELOG: vercel-ignore new-branch build, log SHAs, forbid .git/.env* in .vercelignore
- `53c3e01` — check-vercel-ignore: .git and .env* must NOT be in .vercelignore (Vercel applies it to its git clone and the build gates need them)
- `5dddaed` — vercel-ignore: no previous deployment on a branch builds (found on a Vercel preview, estate 39be6bdb)
- `c1a4a2e` — vercel-ignore: print head/previous/base SHAs to the build log (diagnostic, estate 39be6bdb)
- `7cdbc45` — web-core: scripts/vercel-ignore.sh shared ignoreCommand + gate + tests (Fix Engine 39be6bdb)
- `d788199` — web-core: zightLinks.ts, shared Zight share-link resolver (moved from two local copies)
- `4f08209` — web-core: scripts/lighthouse-gate.mjs, page-speed gate for weekly smoke jobs (CC task 00f3e85b)

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-10-15b] — Security: zod >=4.6.7 (Aikido CVE-2023-54404)

### Fixed
- Pinned `zod` to `^4.6.7` (override), closing the array-schema memory-exhaustion DoS (fixed in 4.6.6). Lockfile change is the single package.

## [2026-10-14] — BugReportButton: drag-and-drop screenshots

### Added
- The screenshot picker is now a drop zone: drag a file onto it, click to choose, or paste an image. Choices are added to rather than replaced, with a thumbnail and Remove for each (`MAX_UPLOADS`, two). The form text points to pasting a Zight link into the description, which the receiving app resolves.

## [2026-10-13] — workflow jobs have timeout-minutes

### Changed

- `ci.yml, public-hygiene.yml` jobs now set `timeout-minutes`, so a hung step is cancelled instead of running to GitHub's 6-hour default on metered minutes. Estate issue a843e60c.

## [2026-10-13b] — web-core CI pin bumped to `6197672`

### Changed
- **`@barttech/web-core` CI pin bumped to `6197672`** (from `2c71967`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `6197672` — web-core: Turnstile host ignored by dead-space scan (Fix Engine 42a9ee69); sendEmailitEmail returns messageId (4ed0e6af)
- `ab0ea3a` — CI: timeout-minutes on every workflow job (Fix Engine a843e60c)
- `a27a8b1` — Merge pull request #16 from djones007/fix/click-event-beacon-not-automated
- `172cd70` — fix(metaCapi): sendClickEvent no longer refuses every real click beacon
- `815f7a7` — Merge pull request #15 from djones007/claude/laughing-bohr-5a5lot
- `9a8cc6e` — experiments: experimentEventTag/liveAssignment take a preferKey
- `be16078` — Merge claude/laughing-brahmagupta-8sbfku: bug-report kind
- `eecbaa8` — bugReport: reporter picks a kind (urgent/security/bug/layout/feature)

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-10-12] — BugReportButton: pick a kind before sending

### Added
- A "What kind is it?" picker (Urgent, Security, Something's broken, Layout / looks off, Nice to have) sent as `kind` in the report JSON. Defaults to "Something's broken". The tracker uses it to set type and priority so urgent and security reports can be worked first when credits are tight.

## [2026-10-10] — web-core CI pin bumped to `2c71967`

### Changed
- **`@barttech/web-core` CI pin bumped to `2c71967`** (from `ba9d248`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `2c71967` — signedRequest: signed-timestamp scheme for producer requests; bartmailEvent signs with it and sends an event_id (estate issue 07e173b7)
- `763b133` — Bump source-map-js (npm audit high advisory)
- `9e9ae6f` — check-dead-space.mjs: CI gate that a repo's mobile spec imports and calls auditDeadSpace (issue 74cbe86c)
- `9880092` — deadSpace.ts: shared dead-space/padding audit for every repo's mobile spec (issue 74cbe86c)

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-10-06c] — web-core CI pin bumped to `ba9d248`

### Changed
- **`@barttech/web-core` CI pin bumped to `ba9d248`** (from `f40018e`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `ba9d248` — Server twin for click events: trackMetaTwin + sendClickEvent (every Meta conversion event gets a server twin with one event id)

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-10-06b] — Dependency advisories: source-map-js, sharp (CI audit gate)

### Fixed
- `source-map-js` raised past `1.2.1` (GHSA-68fv-2mgg-jv7q, event-loop DoS via source-map section offsets) and `sharp` to `0.35.5` (CVE-2026-96889 / GHSA-wq5f-xc86-pv6w, librsvg). Both were failing the CI `npm audit --audit-level=high` gate. The `sharp` `overrides` floor is raised to `>=0.35.5` so the lockfile cannot be held below it. Transitive `dompurify` / `postcss-selector-parser` / `katex` moved where the lockfile allowed.

## [2026-10-06] — Next.js 16.3.6 → 16.3.8 (Aikido critical)

### Changed
- **`next` pinned to `16.3.8`** (from `16.3.6`) to clear Aikido's critical Next.js group (SSRF `CVE-2026-94483` plus six related CVEs, all fixed in 16.3.8). The lockfile moved only `next`, `@next/env` and the `@next/swc-*` platform binaries.

## [2026-10-03b] — LeftNav: mobile top-bar app name links home

### Changed
- **`LeftNav` mobile top bar: the app name is now a link to `homeHref`** (it was a bare `<span>`), matching the desktop sidebar header, which already linked home. Closes the mobile menu on click. Applies to every consumer on its next app-ui bump. Requested via the Command Centre bug button on `/walk` (estate issue ca1ffbfd).

## [2026-10-03] — web-core CI pin bumped to `f40018e`

### Changed
- **`@barttech/web-core` CI pin bumped to `f40018e`** (from `608c788`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `f40018e` — Game Pass is always capitalised (Dom correction)
- `808c17d` — Buyer-facing "ticket" is now "game pass" (safetyNet, ownAddress, buyerContact copy)
- `236eec3` — shared-modules.json: remove the trailing comma that made the file invalid JSON (check-resource-registration could not load it)
- `ebc2c31` — giftAvailability: server-side gift availability client (mechanism only)
- `db22fa7` — Merge remote-tracking branch 'origin/main' into prepaid-codes
- `af2cd56` — prepaidRedeem: generic server-side client for accepting prepaid codes (mechanism only)
- `0ed36d7` — check-resource-registration: drop useless escape in ref pattern (lint, estate 0dfe1c6b)
- `22b9df4` — Registration gate reads the manifest at WEB_CORE_REF; Node 22 timeout test keeps the loop alive (estate 0dfe1c6b, de9b1cb8)
- `592a4df` — buyerContact: 'Your order is safe' when there is no ticket
- `30f684f` — checkBuyerDeliverability: accept a promise of marketing reasons, awaited in parallel
- `efc1071` — ownAddress: shared banner copy and one-click complaint opt-in logic (once per order, no marketing writes)
- `7b1ec2a` — Buyer safety net: email typo suggester, own-address deliverability check + one-click complaint opt-in, neutral success-page block, ticket PDF, human hand-off copy, success-page gate

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-10-01] — web-core CI pin bumped to `608c788`

### Changed
- **`@barttech/web-core` CI pin bumped to `608c788`** (from `e30fd39`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `608c788` — safeRedirectPath: never return a result starting with // or containing backslash/control chars
- `080bfe5` — pageEvents: guard PAGE_EVENTS_URL with isSafeOutboundUrl before sending bearer token
- `14c4520` — check-design-standard: ratcheted gate for the design standard's banned patterns
- `acc3350` — docs(changelog): record Dependabot #10 dependency bump
- `b4a6927` — build(deps-dev): bump the all-dependencies group across 1 directory with 4 updates (#10)
- `1fd3682` — bugReport: server half of the staff Report a bug button
- `ea8b86e` — npm audit fix: brace-expansion (dev-only), unblocks CI audit step
- `b3517ea` — check-webhook-swallowed-errors: warn-only catch-then-2xx webhook gate (estate issue d5995de7)
- `07184be` — cronPause: scheduled-job pause switch (fail-open); HeartbeatStatus gains idle + paused; noteCronCaveat
- `e76cda8` — metaCapi: hashed ln/ph/country/external_id, fbc from a stored click, sendCAPIEventResult

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-09-30e] — Dependency updates (Dependabot #7)

### Changed
- Dependabot group bump (#7): `@types/node` 22 → 26 (major, types only), `@types/react`/`@types/react-dom` 19.3.0, `react`/`react-dom` 19.3.0 (dev), `globals` 17.12.0, `typescript-eslint` 8.70.1. Typecheck, lint and tests pass; `npm audit` 0 vulnerabilities.

## [2026-09-30d] — npm audit fix: brace-expansion advisories

### Fixed
- Lockfile-only bump of transitive brace-expansion@1.1.21, brace-expansion@5.0.12, clearing the high-severity `brace-expansion` advisory. `npm audit` reports 0 vulnerabilities. No application code or package.json changed.

## [2026-09-30c] — BugReportButton: the form opens on the first click

### Fixed
- The icon took the page picture BEFORE opening the form, so on a busy page it looked dead for a few seconds and people clicked again. The form now opens immediately and the picture is taken in the background ("Taking a picture of the page…"); the form is inside the `data-bug-report-ui` wrapper, so it is never in the picture. Sending before the picture is ready waits for it instead of dropping it.

## [2026-09-30c] — SwipeRow: swipe-to-reveal row actions for phone lists

### Added
- **`SwipeRow`** (`SwipeRow.tsx`, client component), promoted from a consumer's bills list. `SwipeRow` (touch/pen drag, `touch-action: pan-y`, drag never counts as a tap, tap on an open row closes it, reduced-motion respected, 44px minimum buttons), `SwipeHoverActions` (the same actions as hover/focus icon buttons for desktop), `useSwipeOpen()` (one open row at a time) and types `SwipeAction` (label, icon, tone, optional confirm text, `onAction`), `SwipeTone`, `SwipeSide`. No business logic; the caller's `onAction` is the server action. Standard (when to use, colours, confirm rules) documented in `CLAUDE.md` and `README.md`.

## [2026-09-30b] — BugReportButton: the page picture keeps the fixed sidebar when scrolled

### Fixed
- The automatic page picture shifted `<body>` with a `transform` to bring the scrolled region to the image origin. A transformed element becomes the containing block for every `position: fixed` descendant, so the sidebar and any fixed header scrolled away with the page: a report filed below the top of a page showed a blank strip where the nav was (first live report). It now shifts with a relative `left`/`top` offset, which leaves fixed elements pinned. `BugCaptureOptions.style` changes shape accordingly (html-to-image `toBlob` still fits it).

## [2026-09-30] — BugReportButton: the staff "Report a bug" icon

### Added
- **`BugReportButton`** (`BugReportButton.tsx`, client component). A bug icon with a "Report a bug" tooltip. On click it freezes a picture of the visible page (through the `capture` prop — pass html-to-image's `toBlob`; no dependency is added here), the URL, route, viewport, the last 25 clicks/navigations (labels only, never input values) and recent uncaught errors, then asks what went wrong. Posts multipart to the app's own `endpoint`, which cleans and forwards it with the shared core module's `bugReport.ts`. Mount it for signed-in staff only.

## [2026-09-29] — web-core CI pin bumped to `e30fd39`

### Changed
- **`@barttech/web-core` CI pin bumped to `e30fd39`** (from `9de5103`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `e30fd39` — bartmailOptin: typed BartmailPartialOptinError + onPartialFailure for post-save failures
- `8234944` — bartmailOptin: throw on a failed tag write or suppression lift (estate webhook audit)
- `16ecca0` — safeHtmlNoDom: media element sources restricted to http(s) (security issue #5 triage)
- `5c54e08` — Security review CI: structured outputs instead of forced tool_choice; Sonnet 5.5

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-09-29] — web-core CI pin bumped to `9de5103`

### Changed
- **`@barttech/web-core` CI pin bumped to `9de5103`** (from `a26ef0f`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `9de5103` — graph: sendMail saves to Sent Items only for mail to someone else
- `6cd780a` — emailit: strip Emailit's broken sort param from suppression pagination

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-09-28] — web-core CI pin bumped to `a26ef0f`

### Changed
- **`@barttech/web-core` CI pin bumped to `a26ef0f`** (from `5920ab4`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `a26ef0f` — emailit: htmlToText strips the hidden preheader span/div
- `e570a8b` — Add check-selfrequested-suppression.mjs gate
- `fdd53f7` — pageEvents: give the form identifier its own `form` field, not the `game` slot
- `24b6b44` — emailit: sendEmailitEmail returns the provider message id on success; EmailitSendMessage gains headers
- `47d68b3` — Add consent accept-rate + form-stage event contracts (consentEvents.ts, formEvents.ts)
- `9808012` — pageEvents: add landing_owner, the owner-exclusion marker for a split test
- `758a8d8` — problemReport: the generic half of an in-app 'Report a problem' (text cleaning, browser family, snapshot fit, allow-listed client context) + tests
- `073686e` — experiments: share the whole split-testing flow (page assignment, price-test resolver, buy-click handler)
- `f663087` — docs: point experiments.ts at the estate split-testing hub
- `792d988` — experiments: sticky assignment across visits (assignSticky/stickyBucket) and per-variant checkoutUrl
- `e64aadd` — Public hygiene: describe the affected consumer by role, not by name
- `2ec58d7` — Fix false positive: "check your email address" validation copy is not a notice
- `917513b` — Gate: a screen that triggers an email must render the post-submit notice
- `4c49a35` — emailit: clear a soft-fail suppression before a self-requested send; add ccNotify module
- `a784c40` — Landing gate: wrapper: manifest lines for pages that call a shared measurement helper

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-09-25] — web-core CI pin bumped to `5920ab4`

### Changed
- **`@barttech/web-core` CI pin bumped to `5920ab4`** (from `10a433b`) by `tools/web-core-propagate.sh`.

Upstream commits in this bump:

- `5920ab4` — CHANGELOG: relabel landing-gate entry 2026-09-25d (collided with concurrent c)
- `1898138` — pageEvents: lead_submit from a form's fetch() is no longer dropped by the page-visit bot gate
- `9cd7964` — Add gate: landing routes must record a server-side page event in after()
- `34209c0` — Add experiments module: server-side cookie-free split testing; pageEvents carries the variant
- `ac9bc81` — Add clientEvents (GA4+Meta eventID dedupe), PostHog no-record paths, legal-placeholder and icon-RGBA prebuild gates
- `74d4662` — sentryNoise: drop Safari extension runtime.sendMessage rejections
- `0ca7971` — Add motion module: shared scroll reveal, stagger, count-up, parallax
- `0620c91` — Font gate: read the baseline through readWithinRoot
- `6be5ec7` — Document check-migration-prefixes.mjs in scripts/CLAUDE.md
- `5bb1050` — Add gate: flag duplicate migration filename prefixes
- `97bf8ff` — Font gate: SKIP_PATH entries must be verified to self-gate, not assumed
- `5b4d6a8` — Run third-party-font gate against this repo's own tree in CI

`WEB_CORE_REF` is the commit CI fetches its shared gate scripts from and runs with `node`. Bumping it is what makes a gate-script fix take effect here — pinning is why that no longer happens on its own, and adopting a change deliberately is the point.


A propagation push is a production deploy, so it gets an entry like any other. Review the upstream commits above for anything behaviour-affecting in this repo.

## [2026-09-23] — Next.js 16.3.6 (CVE-2026-94545, `next/og` RCE)

### Fixed
- **Next.js `16.3.4` → `16.3.6`** — patches `CVE-2026-94545` /
  `AIKIDO-2026-599658` (critical). The Node.js `ImageResponse` implementation in `next/og` renders JSX
  through Satori into SVG and then to PNG, and Satori does not properly escape attacker-controlled
  values landing in SVG content, attributes or styles — they can be interpreted as SVG markup, and
  once they flow into the Node rasterization dependencies this becomes remote code execution in the
  Next.js process. The Edge `ImageResponse` path is not affected.
  This repo does not use `next/og` at all, so this was not
  reachable here — patched anyway, estate-wide across all 22 Next-shipping repos, so the first OG
  route that does take request input is not a live RCE. Lockfile changes are confined to `next`,
  `@next/env` and the eight `@next/swc-*` platform binaries.

## [2026-09-22] — CI now fetches and runs the shared third-party-font gate

### Added
- **`.github/workflows/ci.yml`** — new step "No third-party font CDN loaded at runtime": fetches
  `check-third-party-fonts.mjs` from the public `barttech-web-core` repo (pinned by commit SHA via
  a new `WEB_CORE_REF` env var, same pattern used by every other consumer of that repo's shared
  gate scripts) and runs it against this repo's tree. Passes clean: 8 files checked, 0 findings.

### Why
- This repo is consumed as a vendored submodule by every app with an admin/dashboard shell. The
  gate script deliberately skips a consumer's own vendored-submodule mount paths when that
  consumer runs it, on the assumption each of those repos gates itself against its own tree in
  its own CI. This repo had CI, but never actually fetched or ran this gate — so the assumption
  was false here, and a third-party font load added to a shared component would have shipped,
  unseen, to every consumer that mounts this repo. Purely preventative: the tree was already
  clean before this change.

### Fixed
- **`sharp` 0.35.3 → 0.35.4** (libheif 1.23.2), clearing `CVE-2026-84383` / `GHSA-rgj7-g3m4-5g8c` — a heap-based buffer overflow in the bundled libheif that can reach DoS or RCE on glibc-based Linux when decoding untrusted AVIF. Next.js's image optimiser is the reachable path.
- **`overrides.sharp` raised `>=0.35.0` → `>=0.35.4`. This is the actual fix.** `next@16.3.4` already asks for `^0.35.4`, so the upgrade should have arrived on its own install. The override — added 2026-07-22 as the floor for the *previous* sharp CVE (`GHSA-f88m-g3jw-g9cj`) — widened that requirement back down to `>=0.35.0`, and npm has no reason to move a resolution that already satisfies the range. Patching only the lockfile would have left the same trap armed for the next sharp advisory, so the floor moves with the fix.
- **`js-yaml` 4.3.1 → 4.3.2** — `maxTotalMergeKeys` does not limit CPU use for empty merge sources (DoS). Dev-only, pulled in by `@eslint/eslintrc` at lint time; it is never shipped.

### Notes
- **Aikido reported this in 7 repositories; a lockfile sweep of the working tree found 21.** The free plan watches 10, so the dashboard systematically understates estate exposure — for any dependency CVE the real count comes from the lockfiles, not the dashboard.
- Lockfile change is dependency-only: `sharp`, its per-platform `@img/*` binaries, `@img/sharp-libvips-*` 1.3.2 → 1.3.3, `@emnapi/runtime`, and `js-yaml`. Nothing else re-resolved.
- `npm audit` is clean in this repo after the change.

## [2026-09-07] — LeftNav: longest matching href is the only active row

### Fixed
- **Two rows lit for one page.** On `/campaigns/settings` the Campaigns row (`/campaigns`) and
  the Campaign Settings row were both active, because each row ran its own descendant match.
  Consumers had patched the same fault per row with `exact: true` (six rows in the Command
  Centre: Quotes, Stock cost, Checkout Admin, All platforms, Time & Cost Saved, Settings) and
  every new parent/child pair shipped with it again. `exact` could not fix Campaigns at all —
  it has to stay lit on `/campaigns/<id>`, which is not a row, while yielding to
  `/campaigns/settings`, which is.

### Changed
- `resolveActiveHref()` runs once per route change over every row and returns the longest
  matching href; rows, group highlighting/auto-expansion and the pinned Changelog/Help all
  compare against it. `exact` is still honoured but nothing new should need it. `NavGroupRow`
  now takes `activeHref` instead of `pathname` (internal; not exported).

## [2026-09-02] — Next.js 16.3.3 → 16.3.4

### Changed
- **`next` `16.3.3` → `16.3.4`** (patch). Routine currency, **not** a security fix: no published advisory affects `16.3.3` — every Next.js entry in the GitHub advisory database is patched at `16.2.11` or earlier, and `npm audit` reports no `next` vulnerability at either version.
- Verified with a full local `npm run build` before rollout.

## [2026-09-01] — Next.js 16.3.3: patches critical AVIF heap overflow (GHSA-2xp9-vwfh-vxw4)

### Security
- **`next` upgraded 16.2.11 → 16.3.3**, closing `GHSA-2xp9-vwfh-vxw4` (critical). The Image
  Optimization API decodes AVIF input through `sharp`, which depends on `libheif`; a crafted AVIF
  triggers a heap buffer overflow during decode/scale, giving unauthenticated DoS or remote code
  execution in the Next.js process.

  Exposure here is indirect: `next` is a devDependency of this library — build and test toolchain
  only — and nothing in this package serves images. Patched so consumers installing from this
  lockfile do not inherit the vulnerable tree.

  The devDependency is now pinned exactly (`"16.3.3"`, was `"^16.2.11"`). The `>=15` peer range is
  unchanged, so consumers are not constrained. The lockfile diff is the Next family plus its
  `@swc/helpers` transitive only.

## [2026-08-20b] — Consumers must exclude this mount from `tsconfig`, not just from lint

### Changed

Onboarding step 3b added: a consumer excludes `src/app-ui` from its `tsconfig.json` `exclude` array,
alongside the `src/web-core` already there. The old step 3 covered **lint only**, and that omission
propagated — checked across the estate on 2026-08-20, all 11 consumers excluded `src/web-core` and
**none** excluded `src/app-ui`. All 11 fixed the same day.

### Why

`contrast.test.ts` imports `node:test`, and a consumer's `include: ["**/*.ts"]` pulls it into that
app's type-check. Confirmed with `tsc --listFiles`: it appeared in the root file set of an app with
no relationship to it, and passed only because a Next app already ships `@types/node`. Drop that
dependency, or add a test file here needing something a consumer lacks, and eleven unrelated builds
break on a file none of them own — the failure mode this repo's own `CLAUDE.md` documents as the
reason UI is a separate submodule from the framework-free core.

Excluding is safe because `exclude` only trims the *root* set — imported files are still checked.
Measured before/after: `contrast.test.ts` and `contrast.ts` dropped out, while `LeftNav.tsx`,
`DataTable.tsx`, `BulkActions.tsx` and `DateRangePicker.tsx` stayed. Real boundary errors still fail.

## [2026-08-20] — `LeftNav` gains `signOutHref`

### Added

- **`LeftNav` prop `signOutHref?: string`** — renders Sign out as a plain `<a href>` GET navigation rather than a button bound to a server action. Takes precedence over `onSignOut` when both are passed.

### Why

A framework that content-hashes server-action IDs per build assigns a new ID on every deployment. A user who had the app open *before* a deploy and then clicks Sign out sends the old ID to the new deployment, which has never heard of it — the request fails with *"Failed to find Server Action"*. One consumer shipped that pattern and it surfaced as recurring Sentry errors on its highest-traffic route.

It is invisible in local development and in review: a local session never spans a deployment, so the bug only exists in the gap between two builds. A plain anchor carries no action ID and therefore has no deployment boundary to fall off.

`onSignOut` is unchanged and still supported — golden rule 4, and it remains the right choice where sign-out must do work a GET should not.

## [2026-08-16]

### Changed

- Bumped transitive `nanoid` to 3.3.18 (GHSA high: infinite loop on zero-size custom generator). Lockfile only; reached via postcss, unreachable code path in this app.

## [2026-08-12c] — `softPair`, and Pill defaults to a soft tone

### Added
- **`softPair(colour)`** — a pale tint of the colour behind dark, saturated text of the same hue. Guarantees AA like `accessiblePair`, but *aims* for AAA (7:1) rather than stopping at the floor.
- **`Pill` gains `tone?: "soft" | "solid"`, defaulting to `soft`.** `solid` keeps the old behaviour for the cases where a block of colour is the point.

### Why
The solid treatment shipped, met AA, and was **still reported as hard to read**. That is the useful part: near-black on saturated red is 4.50:1 and on saturated orange 6.33:1 — both compliant, neither comfortable across a list of ninety chips. **Meeting AA is a floor, not evidence that something is pleasant to read.**

The first attempt at `softPair` repeated the same mistake in new clothing: it stopped darkening at the first shade clearing AA and landed red at 4.58:1. Its own test caught that, which is why the test now asserts a *margin* above the minimum rather than a pass. Measured on the real palette:

| Colour | Solid (black text) | Soft |
|---|--:|--:|
| Saturated red `#ff0000` | 4.50 | **7.22** |
| Saturated orange `#f97316` | 6.33 | **7.09** |
| Saturated yellow `#ffea00` | 14.38 | 7.44 |
| Mid green `#008000` | 5.14 | 7.49 |
| Pure blue `#0000ff` | 8.59 | 7.02 |

Hue is untouched — a red chip is dark red on pale pink, still unmistakably red. `PillDot` is unchanged: a swatch must show the stored colour.


## [2026-08-12b] — Patch js-yaml advisory (dev-only)

### Fixed
- `overrides.js-yaml` pinned to `^4.3.1`, clearing a high-severity Dependabot alert (quadratic CPU consumption in `!!omap` resolution). It reached this repo as a **dev-only** transitive of `eslint` → `@eslint/eslintrc`, and this repo is source-only so nothing here is ever shipped or executed in a consumer — but a permanently red alert on the default branch is noise that trains people to ignore the next one.


## [2026-08-12] — Readable chips: `contrast.ts` + `Pill`

### Added
- **`contrast.ts`** — WCAG 2.1 contrast maths (`relativeLuminance`, `contrastRatio`, `parseColor`, `toHex`) plus `accessiblePair(colour)`, which returns a background/foreground pair guaranteed to meet a minimum ratio (AA by default). Pure TypeScript, no React, no dependencies.
- **`Pill.tsx`** — `Pill` and `PillDot`. `Pill` is a coloured chip whose foreground is derived from its background rather than hard-coded. `PillDot` is a plain swatch and deliberately does *not* adjust the colour — it carries no text, so the AA rule does not apply, and a swatch presented as "your colour" must be the stored value rather than an adjusted neighbour of it. Both are server-safe: no hooks, no `'use client'`.
- **`contrast.test.ts` + `npm test`, wired into CI** — sweeps 4,096 colours across the sRGB cube and fails if any produces a sub-AA pair, independently re-measuring each returned pair instead of trusting the reported ratio.
- `@types/node` devDependency and `.testbuild/` ignores, for the `node --test` runner (same arrangement as the estate's other shared module).

### Why
A chip that takes its background from data and writes `text-white` in the markup is readable against the colour it was built with and invisible against the next one someone picks — white on `#ffea00` is 1.23:1. Nothing in a normal pipeline catches it: not `tsc`, not lint, not the build. Deriving the foreground makes the unreadable combination unrepresentable.

Notably, picking the better of black-or-white is **not** enough — pure red fails against both (4.00:1 and 4.44:1), so `accessiblePair` nudges background lightness in HSL, preserving hue and saturation, for the 6% of colours that need it.


## [2026-08-11] — Security hardening: CI persist-credentials (Aikido audit)

### Fixed
- Added `persist-credentials: false` to all `actions/checkout` steps in GitHub Actions workflows. Prevents the GitHub Actions token from persisting in the git credential helper after checkout, reducing blast radius if a subsequent workflow step is compromised (Aikido issue 11).


## [2026-08-01b] — accent prop on LeftNav

### Added
- **`accent?: string` prop on `LeftNav`** — hex colour applied to the app logo square and the active nav row background. Defaults to `#0f172a` (slate-900, existing behaviour). Must have ≥ 4.5:1 contrast against white. Uses inline `backgroundColor` style to avoid Tailwind safelisting constraints.

## [2026-08-01 — later] — Public-hygiene CI gate

### Added
- **`.github/workflows/public-hygiene.yml`** — on every push to main, scans the whole tree
  against a denylist of terms that must never appear in this public repo. The list itself
  lives in a repo secret (committing it would republish the strings it polices); the job
  fails closed if the secret is unset, and reports offending files by term number only.

## [2026-08-01a] — Clarified the public-repo scope rule

### Fixed
- **Resolved an inconsistency between this repo's public-scope warning and other documentation in it that had drifted into naming specific consumer applications and brands.** The rule is unchanged and strict: no secrets, keys, tokens, `.env` values, customer data, brand names, internal repo names, live domains, or estate-architecture detail belong in this repo. Consumer-specific detail (which apps mount this, at what path, and any per-consumer notes) has been moved out of this repo entirely and is now maintained privately, alongside the tooling that reads it.

## [2026-08-01] — Selection keys can no longer collapse; legacy `onDelete` confirms

### Fixed
- **`DataTable`'s default row identity no longer gives every id-less row the same key.** It was
  `String(row.id ?? "")`, so a row set whose objects have no `id` field collapsed onto the single
  key `""`. The user ticks one checkbox, the bar reports "1 selected" (correctly — it is tracking
  one distinct *key*), and `run(selectedRows)` is handed **every row on the page**. In front of a
  bulk delete that is data loss from one click, and it is silent: nothing in the UI shows it.
  Found in the 2026-08-01 security audit. No consumer was affected by the bug at the time it was
  found — every consumer using it already passed `getRowId` explicitly — which is precisely what
  made it a landmine for the next consumer to render a table of rows with no natural `id`.

  The default is now `createRowIdFallback()`, which keys those rows by **row object identity** via
  a `WeakMap`. Unique per row by construction, stable across sorting, filtering and paging (same
  objects, reordered), and when the parent refetches and produces new objects the old keys stop
  matching — `useBulkSelection` already drops ids that are no longer visible, so the selection
  *clears*. Losing a selection is a safe failure; acting on rows the user never ticked is not.

  **Index-keying was deliberately not used as the fallback.** It is unique-per-render, but it is
  also the exact bug the 2026-07-31 promotion removed: indices move under a re-sort, a re-filter
  or a server revalidation, so the action lands on whichever rows now sit in those slots. The
  file's own header documents that; re-introducing it to fix this would have traded one silent
  wrong-rows bug for another.

- **`useBulkSelection` now flags a duplicate-key `getId` in dev.** The fallback only covers callers
  who supply nothing; a caller-supplied `getId` that collapses rows (`getId={(r) => r.type}`) has
  the same failure and cannot be repaired from inside the hook. It now `console.error`s whenever
  the key set is smaller than the row set, naming both counts. Cheap — the `Set` was already being
  built — and it is the check that would have caught this class of bug on day one.

### Changed
- **The legacy `onDelete` prop now confirms before it runs.** It mapped to `confirm: false`, with a
  comment asserting that legacy `onDelete` callers ran their own confirmation. Checked across every
  known consumer on 2026-08-01: **nothing used the prop that way** — every real `onDelete` caller
  either declared its own `actions` entries with an explicit `confirm`, or was unrelated to this
  path entirely. So the flag protected no caller and only pre-armed an unconfirmed bulk delete for
  the next consumer to use the shorthand. `danger: true` now supplies the standard confirmation.
  Behaviour change on paper, no-op in practice; opt out by declaring the action through `actions`
  with `confirm: false`.

### Added
- **`createRowIdFallback(context?)` exported from `BulkActions.tsx`** — additive, per golden rule 4.
  Direct hook callers (a card list, e.g. a queue rendered as cards rather than table rows) get the
  same safe default as `DataTable`. Call it once per list from a `useState` initialiser: the
  generated keys live in its closure, so rebuilding it every render would re-key every row and
  nothing would stay selected. It throws on non-object rows, where there is genuinely no identity
  to key on.
- **`.env` patterns in `.gitignore`** (`.env`, `.env.*`, `.env.local`, `.env.*.local`). This repo is
  public and holds no runtime config, so there should never be an env file here at all — ignored
  anyway, because the cost is one line and the cost of the other outcome is a secret in a public
  repo. Brings it in line with the estate repo baseline.

### Security
- **Dependabot alerts and automated security fixes enabled** on the GitHub repo. The
  `.github/dependabot.yml` *version-update* config was already correct, but the alert toggles were
  off — meaning the monthly PRs flowed while an actual advisory against the pinned toolchain would
  have raised nothing. `npm audit` is clean today; the point is what happens when it is not.

Verified with a throwaway jsdom + `react-dom/client` harness (not committed — this repo has no test
runner and adding one for a single case was not worth the devDependency): render five rows with no
`id` and no `getRowId`, tick one checkbox → one row checked, badge reads "1 selected", the action
receives exactly one row, and that row is the one ticked; selection follows its row through two
re-sorts; select-all still yields five. Re-run against the pre-fix build, the same harness reports
the action receiving all five rows from one tick. `npm run lint` and `npm run typecheck` green.

## [2026-07-31z] — Dependency security: brace-expansion DoS patched

### Fixed
- **`brace-expansion` bumped to the patched 1.1.18 / 5.0.9 lines** (GHSA-mh99-v99m-4gvg,
  GHSA-3jxr-9vmj-r5cp — DoS via unbounded/exponential expansion). Reached transitively through the
  ESLint and build toolchain, so not reachable from a web request, but it was one of the estate's
  largest sources of `npm audit` highs.
- **Lockfile-only change — `package.json` is untouched.** The declared ranges (`^1.1.7`, `^5.0.5`)
  already permitted the patched versions, so no override, no dependency bump, and no ESLint major
  was needed. Both patches were published 2026-07-30; Socket and the npm advisory DB still reported
  "no patch available" because their data predates them.
- Rejected during triage: `npm audit fix` (would have pulled unrelated majors into consuming repos)
  and an ESLint v10 / eslint-config-next v12 upgrade (the latter a four-major *downgrade* against
  Next 16, and ESLint majors are on deliberate estate-wide hold).

Found in the 2026-07-31 estate security sweep. This repo now reports 0 critical and 0 high.

## [2026-07-31d] — `external` nav rows

### Added
- **`external?: boolean` on `NavLinkItem` and `NavChildItem`.** Purely additive — every existing
  prop and export is unchanged, so no consumer has to move.

  A row marked `external` points at a *different application* rather than a route in this one.
  At least one consumer needed several such rows, and they were being rendered through `next/link`
  as ordinary same-tab navigations: the user was dumped out of the app with no way back, and
  nothing in the row warned them beforehand. An external row now renders as a plain
  `<a target="_blank" rel="noopener noreferrer">` — not `next/link`, because there is no
  client-side route to push and nothing cross-origin for the router to prefetch — with a small
  external-link glyph (a new inline SVG; this repo still has no icon library and must not gain one)
  and an `sr-only` "(opens in a new tab)", since a glyph on its own tells a screen-reader user
  nothing.

### Changed
- **Active-state checks go through a new `isRowActive(pathname, item)` helper**, which
  short-circuits `external` rows to `false` before consulting the existing `isActive` string check.
  Both are internal; the export surface is untouched.

  Skipping the check matters more than "an external row should not look active". `usePathname()`
  returns a path and can never equal an absolute URL, so the comparison is structurally always
  false — but it also feeds `hasActiveChild`, which decides whether a collapsed group highlights
  and whether a group auto-expands for the current route. Left in, it was dead work re-run on every
  route change over URLs it could never match. The pinned Changelog and Help rows still call
  `isActive` directly, since those hrefs are internal by definition.

## [2026-07-31c] — `SaveButton`

### Added
- **`SaveButton.tsx`** — submit button for a server-action form that reports in-flight ("Saving…",
  disabled) and just-finished ("Saved", briefly) state, with a `role="status"` announcement so the
  confirmation is not purely visual.

  The default shape for a server-action form is a plain `<button type="submit">Save</button>`, and on
  a fast save that is indistinguishable from a broken button: the action runs, the route revalidates,
  and the page re-renders with the values it already had. Nothing moves. Users respond by clicking
  again or reloading to check — and a double submit on a non-idempotent form is a real bug, not just
  an annoyance. Promoted here rather than kept per-repo because it is a generic mechanism with no
  brand surface, which is exactly this repo's remit.

  It has to be a client component: `useFormStatus()` only reports a form's status when read from a
  component rendered *inside* that `<form>`, so the page owning the form cannot read it — a
  constraint of the hook, not a styling preference.

## [2026-07-31b] — Bulk selection primitive; `DataTable` promoted here

### Added
- **`BulkActions.tsx`** — `useBulkSelection` (hook), `BulkActionBar`, `BulkCheckbox`, and the
  `BulkAction`/`BulkSelection` types. Deliberately **separate from `DataTable`**: bulk selection is
  not a table feature. At least one consumer renders a queue as cards (a body preview does not
  survive a table cell) and needs identical select / select-all / act-on-many behaviour — it calls
  the hook directly. `DataTable` is simply the most common consumer of the same primitive.
- **`DataTable.tsx` + `DateRangePicker.tsx`** promoted out of an earlier shared template. All
  known consumer copies at the time were **byte-identical** 597-line copies — verified by md5
  before moving. Promoted at the point where nothing had diverged, which is the only cheap moment
  to do it; after drift it is a merge, not a move. `DateRangePicker` came along because `DataTable`
  imports it.
- **Generic `actions: BulkAction[]` prop on `DataTable`**, so a queue can offer real domain actions
  ("Release", "Denylist", "Set priority") instead of only Edit/Archive/Delete.
  Actions are bulk-bar-only unless they set `row: true`; a queue with six bulk actions does not want
  six buttons on every row. Destructive actions (`danger: true`) confirm by default.
- **Select-style actions** — an action declaring `options: {value,label}[]` renders a `<select>` in
  the bar and passes the chosen value to `run` as its second argument. This is the shape "Set
  status" / "Set priority" / "Assign to" actually have: a fixed verb with a variable object.
  Without it each value needs its own button, and a real queue (three statuses × four priorities ×
  N agents) produces a bar nobody can use. Fires on change with no separate Apply, and resets to the
  placeholder so the same value can be applied twice in a row.

### Fixed
- **Selection is now keyed by a stable row id, not an array index.** The pre-promotion copies stored
  selected *indices* into the unsorted source array, so re-sorting, re-filtering, or a server
  revalidation between selecting and clicking would apply the action to whichever rows now sat at
  those positions. Silent, and the failure mode is "bulk action hit the wrong records" — not
  cosmetic. `getRowId` defaults to `row.id`; pass it explicitly when rows have no `id`.
- **Selected ids that leave the visible set are dropped**, so the "N selected" count can never claim
  more than is actually actionable after a delete or a revalidate.
- **The bulk bar disables itself while an action runs.** Double-clicking "Delete" previously fired
  two server actions against the same rows.

### Changed
- `onEdit` / `onArchive` / `onDelete` are unchanged for callers — they are mapped internally onto the
  new `actions` array so there is one code path rather than two. Golden rule 4: add, do not break.

## [2026-07-31] — Dependency updates (Dependabot #1, #2)

### Changed
- `actions/checkout` v5 → v7 and `actions/setup-node` v5 → v7 in `.github/workflows/ci.yml` (#1).
- `globals` 16.5.0 → 17.7.0 (#2) — a dev-only major, in the ESLint ecosystem but **not** one of the three estate-wide holds (`typescript`, `eslint`, `@eslint/*`). This repo's CI runs a real `npm run lint` plus `npm run typecheck`, both green on the PR, so it was merged rather than held: the documented reason for the holds is that a lint-less repo can merge a breaking ESLint major on a green tick, which does not apply here.
- Recorded retrospectively during the 2026-07-31 wrap. Both PRs were merged on 2026-07-30 without an entry — a squash-merge of a Dependabot PR touches only `package.json`/`package-lock.json`/workflow files, so nothing forces the changelog the way an ordinary commit does. A merge to `main` is still a change to this repo and gets an entry like any other.

## [2026-07-25e] — Tab-based consumer converted to routes

### Changed
- Docs only. A consumer whose admin area used to be tab-based (a single page switching
  several components on client state) is now mounted like every other consumer — the
  "deliberately out of scope" carve-out for it is gone. It was correct that a tab
  switcher is not a `variant` of this component; what it was not is a reason to leave one
  app on a different shell. That consumer converted its tabs into real routes and then
  mounted this component unchanged — no new prop, no fork. Its home route carries `exact`
  on the row that points at it, matching the pattern used by other root-mounted consumers.
- The lesson worth keeping: **the answer to a consumer with a different navigation model is to change the consumer's model, not to add a flag here.** Every known consumer now shares the same shell, which is the point.

## [2026-07-25d] — Three more consumers mounted

### Changed
- Docs only. Three more apps that already had their own left nav are now mounted, moving them out of "intended consumers" and into active use.
- **Recorded the one thing this component cannot express**, found while mounting a dark-themed consumer: `style` covers the `<aside>` but explicitly not the rows, so passing its dark surface would have put `text-slate-600` labels on a dark background. It mounted **without** `style`, taking the standard light shell. `style` must stop being offered as the answer for a dark consumer — the answer is a themed variant, designed properly, not a third half-working prop.

## [2026-07-25c] — Name every border colour explicitly

### Fixed
- **`border-r`, `border-b` (×2) and `border-t` on the shell now name `border-slate-200`.** Tailwind v4's default border colour is `currentColor`, not v3's `gray-200`, so an unqualified `border-*` took its colour from whatever text colour the *consumer's* `body` happened to set. The sidebar therefore rendered differently in every app: near-black 1px borders in one consumer, effectively invisible ones in another, and correct gray-200 only in a third — which looked right purely by accident, because it happened to carry a Tailwind v3 border-colour compat shim in its `globals.css` while the others did not.

  Found while mounting the second and third consumers. Nothing catches it: `tsc`, lint and the production build are all green either way, and the class names are unchanged — only the resolved colour differs. Same category as the `@source` requirement, and the reason a shared UI component must never rely on a framework *default* that a consumer can silently redefine.

  Visible change for the third consumer above is gray-200 (`#e5e7eb`) → slate-200 (`#e2e8f0`) — imperceptible, and it matches the `border-slate-200` this component already used on group children.

## [2026-07-25b] — `exact` on nav entries; first three consumers mounted

### Added
- **`exact?: boolean` on `NavLinkItem` and on group children**, plus the exported type `NavChildItem` (previously an inline anonymous type). The active check matches whole path *segments*, so a row stays lit on its descendants — right for an orders route staying lit on its sub-pages, wrong for a row that is an ancestor of the entire rest of the nav. One consumer's Dashboard row points at its own admin root, so without this it would render active on every other admin page at once. `/` was already special-cased for exactly this reason; `exact` generalises it. Purely additive — omitted, behaviour is identical to before.

### Changed
- `NavLinkRow` is now given its props explicitly rather than by spreading the nav item, so a new field on the item type cannot silently leak through as an unknown DOM-bound prop.

### Consumers
First three mounts, all at `src/app-ui` (each repo's `@/*` maps to `./src/*`):
- The first consumer's existing nav component became a shim; no call site changed.
- Two more consumers had no admin nav at all previously. Added via a client `AdminShell` wrapper inside the existing admin layout, which keeps that layout's forced `colorScheme: light` (the admin must not follow the visitor's OS dark mode) and its existing fonts/metadata.

Both new consumers pass `changelogHref={null}` / `helpHref={null}` (no such pages) and hide the nav on their login page — a sign-in screen must not advertise the app's route map, and the nav's sign-out row is meaningless there.

## [2026-07-25] — repo created: shared app-shell UI

### Added
- **`LeftNav.tsx`** — the estate's left-hand navigation sidebar, promoted from an earlier
  shared template's own component. Exports `LeftNav` plus the types
  `NavItem`, `NavLinkItem`, `NavGroupItem`, `LeftNavProps`. The original seven props
  (`appName`, `appInitial`, `navItems`, `userEmail`, `onSignOut`, `changelogHref`,
  `helpHref`) are unchanged, so the source template needs only a re-export shim.
- Six optional additive props so real consumers fit without forking:
  `homeHref` (apps rooted under a nested admin path), `widthClassName` (different
  consumers need different sidebar widths), `className` + `style` (a consumer that themes
  with inline style objects and CSS custom properties), `footer` (a slot, instead of a
  prop per app), and `changelogHref`/`helpHref` now accept `null` to hide a row (some
  consumers' admin areas have no such pages, and a pinned row that 404s is worse than
  no row). All documented in `README.md`.
- Repo baseline: `package.json` (source-only, no build, `lint` + `typecheck` scripts),
  `tsconfig.json` (`noEmit`, `strict`, `jsx: react-jsx`), `eslint.config.mjs`,
  `.github/workflows/ci.yml`, `.github/dependabot.yml`, `.gitignore`, `README.md`,
  `CLAUDE.md`, this changelog.

### Changed (relative to the source template's version, folded in from an internal dashboard's own nav component)
- The `isActive` and group-open-state rationale comments — the internal dashboard's copy carried
  the *why* (a plain `startsWith` marks one route active while you are on a similarly-prefixed
  sibling route, because one string is a prefix of the other; group-open is derived
  from the route rather than seeded once, so the section you are in stays expanded after a
  client-side navigation). The template's copy had the code without the reasoning, which is
  exactly the comment a future edit deletes.
- The collapsed-group-with-active-child rationale, likewise folded in from that dashboard's own component.

### Fixed
- `toggleGroup` read the captured `overrides` inside a `setOverrides` functional updater
  rather than `prev`, so two toggles in one render pass could drop one another. It now
  reads `prev`.
- `aria-current="page"` on the active nav row. A background colour is not a signal a
  screen reader can use, so the active row was previously indistinguishable from every
  other row.
- Escape now closes the off-canvas mobile drawer. Dismissing it required pointing at the
  backdrop — a keyboard trap.
- `aria-expanded` on the mobile hamburger, and explicit `type="button"` on every
  `<button>`. A shared component has no control over where a consumer mounts it, and the
  HTML default is `type="submit"` — inside a `<form>`, toggling a nav group would submit
  it.
- The bottom block no longer renders an empty bordered `<div>` when an app passes neither
  `userEmail` nor `onSignOut`.

### Why a separate repo rather than the estate's shared core module
That module is deliberately pure TypeScript with no React and no Next, and it is
mounted in a dozen repos including brand marketing sites that will never have an admin nav. A
`.tsx` importing `react`/`next` there is type-checked by every one of those consumers —
which already broke a build the same day this repo was created, when one consumer's
overly broad TypeScript `include` pattern type-checked a core-module file whose external
dependency import that consumer did not have. UI therefore gets its own repo, mounted
only where it is used.

### Why public
A generic nav shell has no secrets and no IP. Public means Vercel and `actions/checkout`
clone the submodule natively, with no extra token plumbing — plus free secret
scanning, push protection and Actions minutes. The estate's other private shared submodules
are private only where they expose an access-control or entitlement model; that reasoning
does not transfer to a nav shell.

### Dependency choices
`react`, `react-dom` and `next` are **peerDependencies** — the consuming app supplies
them, and a second copy of React resolved from this submodule's tree would be a real bug
(duplicate hook dispatchers). They are also devDependencies purely so `tsc` can resolve
`next/link` and the JSX runtime while this repo checks itself; consumers never install
this package's dependencies and `node_modules/` is gitignored, so the submodule checkout
stays source-only.

ESLint is plain `typescript-eslint`, deliberately **not** `eslint-config-next` — this is
not a Next app (no `app/`, no `next.config`, no build), so that plugin's rules have
nothing to check here and would only import its version constraints.
`eslint-plugin-react-hooks` **is** included and is the one plugin that earns its place: a
conditional or early-returned hook call is a runtime crash in every consumer at once and
`tsc` does not see it, and `exhaustive-deps` covers the stale-closure class of bug the
group-open state is directly exposed to. `eslint-plugin-react` itself is not included —
its value is mostly prop-types and JSX correctness that TypeScript already covers.
`@typescript-eslint/no-explicit-any` is an **error**: an implicit `any` here becomes an
untyped value in every consuming app.

Dependabot carries the estate's TypeScript/ESLint major holds, plus holds on the
`next`/`react`/`react-dom`/`@types/react*` majors — those exist here only to type-check
against what consumers actually run, so auto-bumping a major would have this repo lead the
estate rather than track it.
