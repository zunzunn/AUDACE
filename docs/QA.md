# Verification record

Date: 2026-12-07.

## Passed

- `npm install`: dependencies installed, audit reported zero vulnerabilities.
- `npm run build`: strict TypeScript check and Vite production build pass after implementation and fixes.
- Final bundle: approximately 392 KB JS (124 KB gzip), 21 KB CSS (6 KB gzip).
- Local preview responds HTTP 200 at http://127.0.0.1:5173/.
- Safari desktop visual inspection: opening typography and local villa image rendered.
- Safari responsive mode set explicitly to 390 × 844: opening, room sequence and controls inspected.
- Inquiry: opens as a modal; form accepts demo name/email; submit displays explicit no-send/no-storage confirmation; Escape closes it.
- Room button updates pressed state, description and accessible floor-plan label.

## Findings and fixes

- 390px hero caption crowded the circular exploration control: reduced caption size and reserved control width.
- Large-screen header margins were overridden: corrected the large-screen width rule.
- Safari room-image transition did not visibly complete and SVG fills painted black: switched rooms with explicit hidden state and set SVG fill attributes directly. Removed the button background transition and native appearance.
- Added a dedicated material photograph rather than reusing the living image.

## Remaining verification

Native browser access timed out twice after the corrections, so the final visual fixes have not been re-inspected. The in-app browser host was unavailable; initial verification used native Safari.

Reduced-motion implementation was reviewed in code: Lenis does not initialize, parallax is static, the dusk image is shown immediately, room scroll automation is disabled and CSS animations/transitions are suppressed. Runtime media-preference emulation remains unverified. Complete a keyboard-only focus-loop check too; native dialog semantics and focus restoration are implemented but not fully exercised.

## Demo boundaries

The brand, listing, location, dimensions and floor plan are fictional. Four locally hosted generated images form the visual prototype; several room slots reuse crops. The inquiry form has no backend and does not send or persist data. No public deployment has been performed. The initial showcase commits were pushed to origin/main.

## Workflow simulation checks

- `npm run build` passed with the four new features: approximately 412 KB JS / 130 KB gzip and 29 KB CSS / 8 KB gzip.
- `npm test`: 7/7 pass. Covers Mallorca date rollover, leap day, reserved-slot conflicts and same-booking edits, 45-minute itineraries, personalized follow-up content, calendar timezone/demo markers and HTML escaping.
- Native Safari: Plan my viewing opens with modal semantics, selected-interest controls and the expected 45-minute itinerary.
- The active Safari state changed during the next action, interrupting the browser walkthrough. Booking confirmation, cancellation, draft generation/copy, brochure download and the new 390px dialog layout still require a full browser pass. No claim of complete visual verification is made.
- No extra browser dependencies or services are required. Workflow state is React memory only; no localStorage, backend, paid AI, real calendar bookings, email sending or public publishing.
- Calendar and draft downloads require a user click. The brochure embeds a local image and escapes user-entered text. Copy failure provides a download/manual-selection fallback.

### Siri Diagnostic Lab landing page
Standalone demo/clinic/index.html. Chromium at 390 and 1440 px with reduced motion passed overflow checks, manual branch expansion, photo navigation, simulated location denial and nearest-branch selection at each of five supplied pins. Real GPS and external calls were not tested. Parent demo npm run build passed separately. Serve the standalone page over HTTPS or localhost for location access.

### Dedicated Siri branch pages
The branch chooser now links to five standalone pages, replacing the earlier inline expansion. Chromium at 390 and 1440 px with reduced motion passed simulated S N Pete nearest selection, all five manual links, matching headings, gallery image loads, internal anchors and return navigation. No horizontal overflow observed. Parent build passed separately. Phone, WhatsApp and email links were not sent or dialled.

### Siri Diagnostic Lab source reconciliation, 20 December 2026

[Inventory, clarification report and source register](SIRI_WEBSITE.md)

- The production build passed. The new copy step includes eight public pages under `demo/dist/clinic/` without the intake sheet, source PDFs or legacy fictional clinic files. All 10 Node tests passed, including branch routing, IST schedule boundaries and media consistency.
- Chromium 149 ran against the production files over loopback. All eight pages passed horizontal overflow, same-page anchor, local file and image decoding checks at 320, 390, 1024 and 1440 px. Reduced motion was enabled except at 1024 px. No page errors or local HTTP failures were observed. External font requests were blocked for these checks.
- At 390 and 1440 px, checked five simulated GPS pins and denied permission, the five-slide loop, team profile count, catalogue search including no results, package branch routing, all five branch-to-catalogue links, gallery navigation using Right Arrow and Escape, enquiry branch changes, both email recipients and the four video metadata loads. Screenshot review included the homepage, branch hero, team, comparison and enquiry views.
- Cross-checked the general DOCX against TXT, all five profile URLs, reception and WhatsApp numbers, postal codes and landmarks, KPME IDs and dates, three board IDs and dates, and all 11 brochure price pairs. Reviewed contact sheets of 87 photos and sampled frames of 53 videos. Compared the selected branch and slideshow images to the original folder contents.
- No real GPS, calls, WhatsApp or mail delivery, Google review retrieval, external credential validation, real-device Safari pass or public deployment. No video soundtrack review. The inventory records unresolved details, including reports that were not supplied.
