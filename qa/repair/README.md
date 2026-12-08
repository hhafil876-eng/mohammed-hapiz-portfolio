# Portfolio repair verification — 25 November 2026

Implemented directly in the existing repository. Black/yellow visual identity, portrait, content, CGPA 7.6 and hhafil876@gmail.com remain.

## Layout and reveal root cause

`section-rendering.css` used `content-visibility:auto` with speculative section heights (up to 4,630px). Combined with initial opacity-zero Framer Motion wrappers, offscreen content could appear as large blank regions and change document height when scrolled. These placeholders are removed. Content now starts visible even if IntersectionObserver never calls back. Root scroll measurement elements are positioned; no non-static-container warning occurred in browser checks. Fragment alignment runs after React mounting/font layout, including refresh and direct links. Reduced motion disables CSS movement and displays content immediately.

`repairs.css` applies 72px desktop / 48px mobile section padding, content-driven section heights, compact project/timeline gaps, consistent preview proportions, and responsive grids. About's academic record sits beneath the portrait on desktop; mobile places the introduction first. Skills labels fit the graph, its hint is outside the node area, and the detail overview uses compact columns where appropriate. Achievement cards align without stagger spacers. The duplicate footer back-to-top button is removed.

A separate workspace process consolidated the theme stylesheet and created commits during this work. Those changes were preserved; repair styles are isolated in `src/repairs.css`. No commit, push or deployment was performed by this repair session.

## Enquiry diagnosis and remaining setup

The old handler silently selected `https://formsubmit.co/ajax/hhafil876@gmail.com` whenever `VITE_WEB3FORMS_ACCESS_KEY` was absent. No local environment configuration or application API existed. It then aborted after 20 seconds. A read-only provider check also timed out. This was a direct external-provider request, not a request accidentally served by Vite's SPA fallback. The precise upstream reason (availability, activation, network/CORS) cannot be established without a live provider submission/account access; no such submission was made.

The new browser handler calls same-origin `/api/contact`. The shared server handler is used by Vite development/preview middleware and Vercel's API function; the SPA rewrite excludes `/api/`. FormSubmit is retained. The existing Web3Forms alternative is supported with server-only `WEB3FORMS_ACCESS_KEY`, never a `VITE_` secret. Missing setup returns a clear 503 configuration response immediately. It does not silently switch providers or pretend to deliver mail.

**Owner setup required for real delivery:**

1. Confirm/activate FormSubmit for **hhafil876@gmail.com**. If not activated, the owner must initiate the provider's activation flow and click its verification email. This requires an actual submission; it was deliberately not performed because real test email was not authorized.
2. Set `FORMSUBMIT_ENABLED=true` in the server environment (locally `.env.local`, then restart Vite; production in hosting environment settings when deployment is authorized). `.env.example` documents the setting.
3. If using the previously supported Web3Forms option instead, obtain its access key for **hhafil876@gmail.com** and set server-only `WEB3FORMS_ACCESS_KEY`. Existing `VITE_WEB3FORMS_ACCESS_KEY` configuration must migrate to this server variable.
4. After setup and explicit authorization, perform one real end-to-end delivery check. Provider acceptance and inbox delivery remain externally unverified.

Trimmed name/email/message validation runs in browser and server. Accessible errors, sending state, duplicate guard, loading cleanup, failure value retention, retry, and reset only on confirmed acceptance are implemented. HTTP errors, malformed confirmation, timeout and network failure cannot trigger success. The email fallback explicitly opens the visitor's email app. The unsupported SSL/direct-routing claim is removed.

## Interaction and content audit

- Navigation, Inquire, Initiate Inquiry, Selected Works, mobile menu selection/Escape, skill search/nodes, project filters, case-study keyboard focus trap/restore, resume PDF, copy-email and back-to-top exercised.
- Dialog makes the background inert. Focus indicators and low-contrast text corrected. Skill graph is no longer hidden from assistive technology.
- Generic repository/showcase links removed from unrelated projects. Project-specific BLADEQUEST and ScamShield repositories retained and verified read-only: https://github.com/hhafil876-eng/bladequest and https://github.com/hhafil876-eng/ScamShield . ScamShield's repository identifies https://scam-shield-gules.vercel.app/ as its website; live application availability was not independently established by the web fetch.
- Existing social destinations preserved and audited for URL/target/rel semantics. Authenticated profile availability is not asserted.
- Preview chips explicitly say SIMULATED, with an accessible explanation that all preview metrics are illustrative.
- Organization/profile links are explicitly contextual, not individual credential verification. Existing achievements/descriptions remain.

## Verification

- Production build passed (`npm.cmd run build`).
- Full production-preview Playwright suite: **22 passed**. Tests at **360, 390, 768, 1024, 1440px**, normal and reduced motion; entire-page section scroll, footer, no horizontal overflow, direct Skills links and refresh.
- Mocked form validation, pending/duplicate, success/reset, server rejection, network failure, real client timeout, invalid confirmation, server validation, and retry passed. Server unit checks cover missing configuration, provider activation response, malformed/rejected acceptance, network and abort. No real email was sent.
- Observer-never-fires content visibility test passed.
- Axe WCAG 2 A/AA and 2.1 AA audits passed at 390/1440 for the page and open dialog. Automated audits do not substitute for every possible assistive-technology combination.
- Following final project-link cleanup and graph-label positioning, the 13 affected layout/accessibility/interaction checks were rerun against a fresh production build.
- API routing returns JSON 405 for GET and 422 for invalid POST in development and production preview. No provider call is needed for these checks.

Run locally with `npm.cmd run dev`, then `npm.cmd test`. For production checks: build, run `npm.cmd run preview -- --host 127.0.0.1 --port 4173`, and set `TEST_BASE_URL=http://127.0.0.1:4173` when running tests.

## Screenshots

Before: `before-1440.png`, `before-about.png`, `before-skills.png`, `before-contact.png`.
After full page: `after-360.png`, `after-390.png`, `after-768.png`, `after-1024.png`, `after-1440.png`.
After sections: `after-about.png`, `after-skills.png`, `after-contact.png`; `mobile-home.png`, `mobile-about.png`, `mobile-skills.png`, `mobile-projects.png`, `mobile-contact.png`.
Section-only final screenshots hide the fixed navigation/back-to-top overlay for unobstructed comparison; full-page captures retain the normal page UI.
