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

The brand, listing, location, dimensions and floor plan are fictional. Four locally hosted generated images form the visual prototype; several room slots reuse crops. The inquiry form has no backend and does not send or persist data. No public deployment or Git push has been performed.
