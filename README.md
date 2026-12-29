# PartyPass

PartyPass runs as a self-contained demo with in-memory accounts, demo parties, and HTTP-only cookie sessions. No database or external service is required.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. You can create an account from `/auth`; the account lasts until the server restarts.

The seeded demo account is `alex@example.com` with password `password123`.

## Development

```bash
npm install
npm run dev
```

Other checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Current scope

Party discovery, party management, authentication, and profile editing use demo data. New accounts and profile edits are kept in memory and reset when the server restarts.
