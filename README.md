# Audace

Agency workspace. The first project is a cinematic real-estate showcase in `demo/`.

## Local development

```sh
cd demo
npm install
npm run dev -- --host 127.0.0.1
```

Production validation: `cd demo && npm run build`.

## Project documents

- [Agent workflow](AGENTS.md)
- [Visual direction](docs/DESIGN.md)
- [Media specification](docs/MEDIA.md)
- [Implementation plan](docs/PLAN.md)
- [Verification record](docs/QA.md)

Serein Estates and Casa Oliva are fictional demo identities. Inquiry submission is a local demonstration; no inquiry is sent.

## Current preview

Local preview: http://127.0.0.1:5173/ while the Vite process is running. The implementation includes an original day/night image pair, responsive room plan, material study and inquiry sheet. See the QA record for browser verification limits.

## Agency workflow demo

Use **Plan my viewing** below the evening chapter, or **Explore the agency workspace**. The four connected simulations include itinerary planning, scheduling/rescheduling/cancellation, editable follow-up drafts and a live property launch studio with HTML brochure export. All data is in-memory and nothing is sent or published.

- [Feature catalogue](feature.md)
- [Workflow design](design.md)
- Run focused workflow tests: `cd demo && npm test` (Node 22.18+ or current Node recommended for native TypeScript stripping).
