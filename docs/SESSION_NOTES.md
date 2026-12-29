# AI Session Notes

Continuity log for AI coding sessions on this repo. Each entry covers one
work session: what shipped, what broke, what's still open. Newest entry on
top. Read this before starting new work — it has context that isn't in
`ROADMAP.md` (which is the forward-looking backlog) or git history alone
(commit messages don't capture the "why" behind incidents or dead ends).

---

## 2026-12-29 — Town pages, fleet page, review schema fix

- Six town pages at `/windshield-repair/[town]` from `src/lib/towns.ts`
  (Benton, Bryant, Sheridan, East End, North Little Rock, Jacksonville) and a fleet page at
  `/fleet-windshield-repair`. Linked from the nav, footer and service-area page.
- Homepage H1 now says what the business does and where. Titles on services,
  reviews, FAQ, gallery and contact say "windshield repair".
- Fixed Search Console's critical "Review has multiple aggregate ratings":
  `/reviews` repeated the rating already on the global AutoRepair node.
- FAQ schema now lives only on `/faq`, built from the visible questions.
- Removed a claim that Arkansas law makes insurers cover repairs. It doesn't.
- Fleet price wording: by number of vehicles, as little as $50 for the first
  repair, later repairs on the same windshield discounted until it's replaced.
  The old $50 to $25 ladder is gone everywhere. Don't publish a ladder again.
- Cabot removed: too far. Jacksonville is the limit in that direction.
- Share image is now a real 1200x630 card (`public/images/og.png`).
- Sitemap dates are fixed instead of "now", which changed every night.
- Desktop nav starts at `xl` because of the extra Fleets link.

---

## 2026-07-28 — Automated review requests (email + SMS) and toll-free provisioning

**What shipped** (branch `feature/auto-review-emails`, pending merge to main):
Won → automatic review-request email via SES (zero taps) + one follow-up 3
days later, processed piggyback on queue GET (no cron), DynamoDB
conditional-write claims prevent double-sends. Automated SMS channel via
AWS End User Messaging is fully wired but dormant until
`SMS_ORIGINATION_IDENTITY` is set. SMS consent disclosure added to the
contact form (needed for toll-free verification). Full architecture and
the activation checklist: `docs/REVIEW_AUTOMATION.md`.

**AWS provisioning done via CLI this session:** toll-free number
+1 (855) 939-4817 ($2/mo) and toll-free verification registration created,
all fields set, number associated. Still open when this entry was written:
attach opt-in screenshot of the *deployed* contact form (needs the merge
to main first), then `submit-registration-version`; Drake to click
"Request production access" in the End User Messaging console (account is
in SMS sandbox); after approval set the Amplify env var + IAM permission
(checklist in the doc).

**Privacy rule established:** the business address on the AWS registration
is private carrier paperwork. This is a public repo — the address must
never appear here or on the website. Business is 100% mobile.

**Gotchas:** AWS rejects `https://` in the registration website field
despite its documented regex (use bare domain). `US_TOLL_FREE` is not a
valid registration type — it's `US_TOLL_FREE_REGISTRATION`.

---

## 2026-07-25 — Password recovery was broken; removed CodeCommit remote

**Why it came up:** Drake asked to write the queue password into the docs
because he keeps forgetting it. Declined — **this is a public GitHub repo**,
and a gitignored file is one `git add -f` from permanent exposure. But the
underlying complaint was real, and the cause was worse than forgetfulness:

**Every documented way to recover the password was broken.** The README's
"Forgot the password?" command and all of `scripts/reset-queue-password.sh`
drove Elastic Beanstalk, which was terminated in the 2026-07-11 migration.
Both had been dead for two weeks. There was no working way to look the
password up, which is exactly why it kept getting lost.

### Fixed

- **`scripts/get-queue-password.sh`** (new) — reads it from Amplify.
  `--copy` puts it on the clipboard instead of in terminal scrollback.
- **`scripts/reset-queue-password.sh`** — rewritten for Amplify. Two traps
  it now handles: `update-app --environment-variables` **replaces the whole
  map** (setting one var bare would wipe the other nine — the script merges
  with `jq` and aborts if the count drops), and Amplify env vars are
  **build-time only**, so it triggers a rebuild and waits rather than
  leaving the new password inert.
- **`scripts/pre-commit-secret-guard.sh` + `install-hooks.sh`** (new) —
  blocks staging `.env`/key files or adding lines that hardcode a
  password/API key/token. Prints the variable name, redacts the value.
  Deliberately does **not** embed the real password (that would just move
  the secret into another file on disk); it matches on name and shape.
  Hooks aren't version-controlled, so run `install-hooks.sh` per clone.
- **README** — corrected the recovery/reset/env-var/deploy sections, which
  were all still EB. Added the "never written down in this repo" policy.
- **Removed the `codecommit-origin` remote** (leftover from EB, 5 commits
  behind, not in the deploy path) and repointed `main`'s upstream at
  `origin/main` — removing the remote had left the branch with no upstream.

**Note:** `SENDGRID_FROM_EMAIL` is still set in Amplify but unused since the
SES migration. Harmless, worth deleting on the next env-var pass.

---

## 2026-07-24 — `+ Add Lead`: manual leads in `/queue`

**Why:** the review-request SMS automation (shipped 2026-07-03) only ever
fired for customers who filled out the contact form. `/api/queue` had a
`GET` but no `POST`, so a phone-call or walk-up job could not be entered
at all — and for a mobile repair business those are likely most of the
work. The automation was real but reaching a fraction of jobs.

### What shipped

- **`POST /api/queue`** — same `x-queue-auth` password as the rest of the
  queue API. Requires a name and a phone with ≥10 digits (the review SMS
  is the point of a manual lead and needs a real number to deep-link);
  optional vehicle/notes/email/serviceType; status defaults to `new` and
  falls back to `new` if an unknown value is posted. Anything past `new`
  stamps `contactedAt` — the conversation already happened offline.
  All string fields trimmed and length-capped.
- **`source` field** on `Submission` (`"web" | "manual"`). Optional —
  records written before today simply lack it, so treat missing as
  `"web"`; no migration. The contact form now tags its own leads `"web"`.
  Manual leads show "· added manually" on the card.
- **`+ Add Lead` form** in the `/queue` header. Adding a lead as **Won**
  runs the same path as flipping the dropdown to Won: marks
  `reviewRequestedAt`, then opens Messages prefilled. A green hint says
  so before you submit. If an active status filter would hide the lead
  that was just added, the filter resets to All.
- **Fixed the raw-phone inconsistency** flagged in the 2026-07-03 entry:
  the plain Call/Text buttons used `sub.phone` verbatim while the review
  buttons sanitized. Both now go through one `phoneDigits()` helper, so
  `(555) 867-5309` yields `tel:5558675309` and still *displays* formatted.

### 🔥 Found while testing: `/queue` writes have been broken in production all along

Drake reported the action buttons not working. **All 7 production leads were
still `status: "new"`** — no status change had ever persisted, going back to
April. Root cause was IAM, not code: `rockstar-amplify-compute-role`'s policy
granted only `PutItem, GetItem, Query, Scan` on the leads table.

Three gaps, confirmed with `aws iam simulate-principal-policy`:

| Missing | Broke |
| --- | --- |
| `UpdateItem` on the table | every status change, notes, review tracking |
| `DeleteItem` on the table | the Delete button |
| `Query` on the **index** ARN | every filter chip except All |

The index one is the subtle one: **granting a DynamoDB table ARN does not
grant its GSIs** — an index is a separate resource. The policy named the
table only, so the `status-submitted-index` Query behind the filter chips
was denied while an unfiltered Scan worked fine.

This survived months because reads worked (leads displayed, contact form
saved) and **the client never checked `res.ok`** — a failed PATCH just let
the card snap back with no error. Fixed both halves:

- Policy corrected (`UpdateItem`/`DeleteItem` on the table, `Query`/`Scan` on
  the index ARN; S3 + SES statements unchanged). Applied 2026-07-24, verified
  by simulation. No redeploy needed for an IAM policy edit.
- Every write in `queue/page.tsx` now goes through a `patchLead()` helper that
  surfaces failures in a dismissible red banner naming the missing permission.
  A failed load does the same.

**Lesson: reads working proves nothing about writes.** When something in
`/queue` misbehaves, check the compute role before the code.

### Testing note

Tested against a throwaway DynamoDB table (`rswr-queue-testscratch`,
same key schema + `status-submitted-index` GSI) rather than the
production table — dev server run with `DYNAMODB_TABLE` pointed at it.
Verified 401s, both 400 validation paths, 201 creation, the GSI query
path, `markReviewRequested` on a manual lead, and the generated `sms:`
href. Scratch table deleted afterward; production table untouched.
**Do this again** rather than writing test leads into real data.

One thing not exercised end-to-end: actually *navigating* to the `sms:`
URI from automated Chrome — it pops an external-protocol dialog that
freezes the extension. The href itself was verified by reading it.

---

## 2026-07-11 — Migrated EB → AWS Amplify; SendGrid → SES

**Why:** cost. On Elastic Beanstalk this marketing site ran a full-time
t3.small + its own ALB + public IPs (~$30/mo) — overkill for a Next.js site.
Moved to Amplify Hosting (~$2–5/mo). Full deploy reference now in
[`DEPLOYMENT.md`](DEPLOYMENT.md).

**End state: live on Amplify, verified.** `rockstarwindshield.repair` (apex +
`www`) serves the Amplify app over HTTPS (ACM wildcard cert). Contact form
(DynamoDB + S3 + email), `/queue`, and all routes verified on the live domain.
EB env `rswr-production` terminated (ALB + t3.small gone).

### What shipped
- **Amplify app** `d12me65ddm59c9` (`WEB_COMPUTE`), auto-deploys from GitHub
  `main`. AWS access via compute role `rockstar-amplify-compute-role` (scoped to
  the contact table, backup bucket, and SES domain) — **no static keys**.
- **SendGrid → SES.** `src/app/contact/actions.ts` now uses
  `@aws-sdk/client-sesv2`. SES domain DKIM-verified; branded email templates
  unchanged. SendGrid dependency removed.
- **DNS cutover** to CloudFront `d12tb39mmpio0g.cloudfront.net`; dead SendGrid
  DNS records (`s1`/`s2._domainkey`, `em3661`) removed.

### 🔥 Two Amplify gotchas that cost most of the session (both fixed)
1. **Static pages break Server Actions.** `/contact` was statically prerendered,
   so CloudFront served the cached page for the form's POST — the action never
   ran (form said "success", nothing saved, no email; logs showed `Connection
   closed` / `x-nextjs-cache: HIT` on a POST). Fix: `export const dynamic =
   "force-dynamic"` in `src/app/contact/page.tsx`.
2. **Amplify doesn't pass console env vars to the SSR runtime** (build-time
   only). `process.env.*` was `undefined` at request time → S3 backup skipped,
   `/api/queue` 401 (`QUEUE_PASSWORD` undefined), reviews couldn't fetch. Fix:
   inline server-only vars at build in `next.config.ts` (`env` block; verified
   server-bundle-only, no client leak).

### What's still open
- Delete the stray `SENDGRID_FROM_EMAIL` env var in the Amplify console (dead;
  code uses `CONTACT_FROM_EMAIL`).
- Cancel the SendGrid account (nothing uses it now).
- README still says "Next.js 15" (actually 16.1.6) — cosmetic.

### Mistakes / lessons (for future reference)
- Don't set `AWS_*` env vars in Amplify — they're rejected; region comes from
  the runtime and creds from the compute role.
- Adding env vars in the console alone is not enough on Amplify SSR — server
  vars must also be in `next.config.ts` `SERVER_ENV_KEYS` to reach runtime.
- A compute-role change needs a **redeploy** (`start-job RELEASE`) to take effect.

---

## 2026-07-03 — Place ID recovered; live reviews DEPLOYED and verified

**Starting point:** live-review plumbing shipped last session but inert —
the Place ID couldn't be found via any Places API search, so
`GOOGLE_PLACE_ID`/`GOOGLE_PLACES_API_KEY` were never set in production and
`/reviews` still showed the "be one of our first reviews" empty state.

**End state: live Google reviews are in production and verified.**
`rockstarwindshield.repair/reviews` shows the 5.0 summary card and D C's
full review; home page shows the rating badge; JSON-LD emits the real
`aggregateRating` (5.0, 2 reviews). Environment `rswr-production` is
Ready/Green on version `live-reviews-260703` (commit `27cc834`).

**Later same day:** added a review-growth playbook to ROADMAP.md (ask
word-tracks, SMS templates, QR leave-behinds, follow-up cadence, and the
Google/FTC guardrails) and generated a decode-verified QR code for the
review link (`public/review-qr.{svg,png}`, EC level H). Deployed as
version `review-qr-260703` (commit `e51da6e`) via the full app-version
path — Ready/Green, QR served at `rockstarwindshield.repair/review-qr.png`,
site health re-verified.

**Also:** tightened the 404 tagline to "This page is beyond repair. Your
windshield isn't." (commit `93616e1`). Deployed as version
`404-copy-260703` via the full app-version path (Drake ran the AWS
commands) — Ready/Green, verified live: home 200, unknown URL returns 404
with the new copy.

**Also: review-request SMS automation in `/queue`.** Marking a lead
**Won** now auto-opens Messages prefilled with the customer's number and
a personalized review request (first name + review link) — one tap to
send. Won cards get an ★ Ask for Review button, a ★ Send Reminder button
after 24h with no follow-up, and an "asked Xh ago" chip. Tracked via new
`reviewRequestedAt`/`reviewFollowupAt` fields (PATCH route accepts
`markReviewRequested`/`markReviewFollowup`; server-side timestamps —
existing DynamoDB items just lack the attrs, no migration needed).
Chose `sms:` deep links from Drake's own phone over an SMS API on
purpose: no A2P/10DLC carrier registration, no cost, and texts from a
known number convert better. Phone numbers are sanitized to digits for
the `sms:` URI. Note: the older bare "Text" button still uses the raw
phone string — harmless for 10-digit input but inconsistent; candidate
cleanup. Deployed as version `review-sms-260703` (commit `65a8699`) —
Ready/Green, verified the served `/queue` JS bundle contains the new
flow and the review URL. Pushed to both remotes (GitHub `origin` and
CodeCommit `codecommit-origin`; the latter needs the
`aws codecommit credential-helper` to push).

**Also: README overhauled for the queue system.** Drake forgot the
`/queue` password — there is no in-app reset by design (single shared
password in the `QUEUE_PASSWORD` EB env var, compared server-side against
the `x-queue-auth` header; never stored in the browser). Recovery is a
read-only `describe-configuration-settings` query (the AI session can't
run it — the permission classifier blocks printing prod secrets — so
Drake runs it himself; exact command now in the README). Changing it
requires the full app-version deploy recipe (env vars + `--version-label`
in one `update-environment` call, per the 2026-07-01 incident). README
now documents: the `/queue` page + review-SMS workflow, all env vars
(queue, DynamoDB, Google reviews), password recovery + rotation recipes,
the `git archive` deploy method, and the two git remotes with the
CodeCommit credential-helper quirk. Docs-only change — no deploy needed.

**Also: queue password reset + rotation script.** Drake forgot the
`/queue` password and asked for a reset. Added
`scripts/reset-queue-password.sh` (committed `536c3d9`): generates a
random password (or `--prompt` for a custom one — never accepts it as a
bare argument, to avoid shell-history/`ps` leakage), then runs the full
app-version deploy recipe (git archive → S3 → new app version →
`update-environment` with the password change in the *same* call) so a
reset can't accidentally become the config-only update that caused the
2026-07-01 outage. Ran it once for real: deployed as version
`queue-password-260703161105`, environment reached Ready/Green in ~2
minutes, site verified 200. Drake has the new password. README's
"Changing production env vars" section now points to the script as the
preferred path, with the manual recipe kept as a fallback for other vars.

### What was done

1. **Recovered the Place ID without the API**: decoded the g.page review
   link token (`CZzNaFXq_6XaEBl` → protobuf → CID `15755280253345910172`),
   fetched `maps.google.com/?cid=<CID>`, and extracted the Place ID from
   the embedded `/maps/preview/place` payload:
   **`ChIJgQui0ml6RmERnM1oVer_pdo`**. Cross-checked keylessly:
   `search.google.com/local/reviews?placeid=…` resolves it to Rockstar
   Windshield Repair with the matching ludocid. Search indexing is still
   missing (that part of last session's finding stands), but Place
   *Details* lookup by ID is a different path and should work.
2. **Upgraded review surfaces** (commit `27cc834`):
   - `/reviews`: live rating-summary card (big 5.0 + stars + "Based on N
     Google reviews" + profile link) — this also surfaces star-only
     ratings that can't render as text cards; "Read all of our reviews on
     Google" link under the cards; stronger always-present
     leave-a-review CTA card.
   - Home page: rating badge (5.0 ★★★★★ · N Google reviews → /reviews)
     under the "What People Are Saying" heading; section now renders when
     a rating summary exists even before any text reviews do.
   - Verified end-to-end with a temporary mock of the Places response
     (dev server, curl assertions on `/`, `/reviews`, and the JSON-LD
     `aggregateRating`), then reverted the mock. `npm run build` clean.
3. **Updated ROADMAP.md** with the recovered Place ID and remaining steps.
4. **Verified Place Details with the real API key** — returns rating 5.0,
   userRatingCount 2, and both reviews (D C full-text, Madison Burrow
   star-only). Also verified end-to-end locally with real credentials
   before deploying.
5. **Deployed to production** (Drake ran the commands): `git archive` of
   commit `27cc834` → S3 → application version `live-reviews-260703` →
   `update-environment` with **both** `--version-label` and the two env
   vars (`GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`) in one call, forcing
   the full app-deploy path so the predeploy build hook ran. No downtime.
   Verified live afterward: summary card + D C's review on `/reviews`,
   rating badge on home, real `aggregateRating` in JSON-LD.

### What's still open

- [ ] **Predeploy-hook fragility still unfixed** (see 2026-07-01 entry).
      Deploys that follow the full-app-version recipe are safe, but any
      config-only env change (CLI *or* EB console) still breaks the site.
      Highest-value remaining infra item.
- [ ] **Places search indexing still lagging** — harmless now (we look up
      by Place ID directly, which works), but worth knowing: the listing
      still doesn't appear in Text Search/Autocomplete. More GBP activity
      (photos, posts, reviews) may speed it up.
- Reviews cache for 24h (ISR on the Places fetch), so a new Google review
  appears on the site within a day, no deploy needed.

---

## 2026-06-29 → 2026-07-01 — Real Google reviews end-to-end

**Starting point:** the site had fabricated testimonials (invented customer
names) on the home page and `/reviews`, plus a fake `AggregateRating`
(5.0★, "47 reviews") in JSON-LD. Both violate Google's and the FTC's rules
and risk the GBP listing getting penalized.

### What shipped

1. **Removed all fabricated review content** (commit `9023392`). Replaced
   with a self-healing system: reviews render only when real ones exist.
   Added `NEXT_PUBLIC_GOOGLE_REVIEW_URL` / `NEXT_PUBLIC_GOOGLE_PROFILE_URL`
   config hooks and an honest "be one of our first reviews" CTA.
2. **Found the real GBP data** by logging into the Google Business Profile
   dashboard (owner: Drake, account visible as "Drake Duncan" in the GBP
   UI). The business already had **2 real 5-star reviews** (5.0 average) —
   one full-text review from "D C", one star-only from Madison Burrow.
   Grabbed the real URLs:
   - Review link: `https://g.page/r/CZzNaFXq_6XaEBl/review`
   - Profile share link: `https://share.google/8riILqqwuhuN7cyrQ`
3. **Built live Google review fetching** (commit `268d941`) so reviews never
   need manual copy-pasting again:
   - `src/lib/google-reviews.ts` — fetches from Places API (New) Place
     Details, ISR-cached 24h, gracefully returns empty when unconfigured.
   - Home page, `/reviews`, and `JsonLd`'s `aggregateRating` all read from
     this live source now.
   - Deleted `src/lib/reviews-data.ts` (the old manual-entry file).
4. **GCP setup completed** (project `rockstar-windshield-repair`, billing
   linked, both Places API (New) and legacy Places API enabled, API key
   created and restricted to Places API only).
5. **Documented an indexing gap** (commit `b79d212`): the business's Place
   ID cannot be found via *any* lookup method — New Text Search (by name, by
   name+location bias), New Autocomplete, legacy Find-Place-by-phone, legacy
   Text Search, and even Google's own public Place ID Finder tool (which
   instead surfaces an unrelated same-named business in Temple, TX). The API
   key itself is confirmed working (a control query for "Googleplex"
   succeeds). Conclusion: Google's Places API dataset is separate from the
   consumer Search/Maps/GBP-dashboard index, and this listing — a newer,
   service-area business without a finalized public address — just isn't in
   it yet. This is **not** related to which Google account the GCP project
   was created under (Places API is a public data API with no ownership
   check); that was checked and ruled out explicitly.
6. **Set the two GBP env vars on production** (`rswr-production`, AWS
   Elastic Beanstalk, us-east-1) via `aws elasticbeanstalk update-environment`.

### 🔥 Incident: this env-var update took production down (~15 min)

**Root cause:** this app's `next build` only runs inside
`.platform/hooks/predeploy/01_build.sh`. AWS Elastic Beanstalk **skips
predeploy hooks for config-only updates** (env var changes with no new app
version) — it only runs them for full app-version deploys. The config-only
update flipped in raw, unbuilt source with no `.next` directory, so
`next start` failed on every instance with "Could not find a production
build in the '.next' directory." Confirmed via EB tail logs
(`RunConfigDeployPostDeployHooks` ran; no predeploy hook execution logged).

**This would happen again** from *any* env var change made through the EB
console too, not just the CLI — it's a structural gap in the deploy setup,
not something specific to these two vars.

**Fix applied:** packaged the current repo (`git archive` of commit
`b79d212`) as a new application version (`gbp-reviews-live-260701`) and
deployed it via `create-application-version` + `update-environment
--version-label`, forcing the full app-deploy path so the predeploy hook
reran. Verified: HTTP 200 on `/` and `/reviews`, instance health Green, no
causes, `sameAs` and review-link URLs confirmed live in page HTML. Total
downtime ~15 minutes. As a side effect, this also shipped the live-reviews
integration to production (it was going to be deployed anyway).

**⚠️ Not yet fixed — real follow-up item:** move the Next.js build out of
the predeploy hook (into a Dockerfile, a `postdeploy` hook, or a CI build
step before upload) so a future config-only change can't break the site
again. Flagged to the user, not yet actioned.

### What's still open

- [ ] **Fix the predeploy-hook fragility** described above (see the ⚠️
      above). This is the highest-value remaining item — it's a live
      landmine for any future config change.
- [ ] **Place ID still unresolved.** Re-check periodically with:
      ```
      curl -s -X POST "https://places.googleapis.com/v1/places:searchText" \
        -H "Content-Type: application/json" \
        -H "X-Goog-Api-Key: YOUR_KEY" \
        -H "X-Goog-FieldMask: places.id,places.displayName" \
        -d '{"textQuery": "Rockstar Windshield Repair, Little Rock, AR"}'
      ```
      Once `places[0].id` comes back non-empty, set `GOOGLE_PLACES_API_KEY`
      and `GOOGLE_PLACE_ID` in production (**but deploy them via a full
      app-version deploy, not a bare `update-environment` config change** —
      see the incident above) and live reviews activate automatically.
- [ ] Finish the GBP service-area setup, categories, photos — see
      `ROADMAP.md` action items, unchanged by this session.
- The GCP API key is currently only known to this session's conversation
  history and whatever the user has saved — it is **not** stored anywhere
  in this repo (by design, it's a secret). If continuing this work in a
  fresh session, the user will need to supply it again or pull it from GCP
  Console → APIs & Services → Credentials (project
  `rockstar-windshield-repair`).

### Mistakes made this session (for future reference)

- Ran `aws elasticbeanstalk update-environment` to set env vars without
  first checking whether this platform's deploy pipeline treats config-only
  updates differently from full deploys. It does, and it broke production.
  **Lesson:** on this repo specifically, always deploy env var changes via
  a full app-version deploy (see fix steps above), never a bare
  `update-environment --option-settings` call.
- Browser automation (Claude in Chrome extension) intermittently failed
  mid-session (screenshot errors, 0x0 viewport reports) while attempting
  GCP Console UI steps. Pivoted to walking the user through those steps
  manually rather than fighting the tooling — worked fine once shifted.
