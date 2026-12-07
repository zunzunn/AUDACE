# Workflow simulation design

Extends the cinematic Serein Estates showcase. See docs/DESIGN.md for the original website direction and feature.md for behavior and scope.

## Principles

Preserve the architectural presentation. Add one quiet invitation after the evening chapter: “Plan my viewing.” An adjacent plain-text entrance opens the agency workspace. All four features share one modal workspace, with a persistent simulation label and close button. No floating chat widget or intrusive promotion.

## Visual language

Warm parchment #F5F0E8, deep ink #181B18, forest #2D6A4F and soft olive surfaces. Italiana display headings and DM Sans interface text. Hairline borders, square cards, generous spacing, 44px minimum interactive targets and visible focus. Avoid small decorative labels for essential instructions.

## Desktop composition

A centered workspace up to 1200px wide. Four feature navigation buttons beneath a restrained brand header. Each screen has a short introduction followed by two columns: inputs or agent brief on the left, itinerary, draft or listing preview on the right. Confirmation and error/status feedback stay near the relevant content.

## Mobile composition

Full-screen dialog with its own scrolling. Feature navigation becomes a two-by-two grid. Content stacks in reading order. Day choices use three columns and time choices two. Inputs are at least 16px. Controls wrap rather than overflow; closing and resetting remain accessible.

## Screen specifications

### Plan my viewing

Checkbox cards select living spaces, courtyard/pool and materials. A visit-style select adjusts the closing conversation. The right column shows a 45-minute itinerary and existing villa photograph. With no spaces selected, explain the next action and disable continuation.

### Viewing scheduler

Seven future days calculated in Europe/Madrid. Available and selected slots are visually distinct; reserved slots are disabled and labeled. Demo name and email use native required/email validation. Confirmation presents the itinerary and local appointment time, with calendar download, reschedule and cancel actions. Cancellation releases the slot within this session. Explicitly state no real appointment exists.

### One-click follow-up

Left: sample or session booking briefing, recipient, interests, appointment and tone. Right: editable plain-text draft. Copy/download only; no Send action or false sent confirmation. Changing the selected lead or tone clears the old generated draft to prevent mismatched details. Explain scripted generation, clipboard failure and the absence of email delivery.

### Property launch studio

Edit name, location, area, bedroom count and story. Choose one of three existing manifest photographs. A live listing preview reflects changes immediately. Preview launch validates fields and exposes a brochure download with an explicit simulated-launch result. Any edit returns the card to draft state. Export embeds the image and escapes all entered text; the downloaded HTML works independently of the development server.

## Shared states and accessibility

Native dialog supplies modal semantics, Escape dismissal and focus containment; opening saves and closing restores the trigger focus. Form fields have visible labels. Pressed and current states have semantic attributes. Status messages use role=status. Reset asks for confirmation inside the workspace and clears all demo session data. No workflow animation is necessary; the experience remains static under reduced-motion preferences. Data lives only in React memory, not localStorage or a server.

## Media

Reuse the local images defined in demo/src/media.ts. No new third-party image URLs. Layout cards reserve their image frames. Generated photography and all property facts remain fictional.
