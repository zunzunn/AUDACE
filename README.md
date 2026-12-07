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
