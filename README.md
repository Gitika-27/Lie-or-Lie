# Lie or Lie: The Perfect Lie

A daily detective mystery game built for Reddit using Devvit Web.

Investigate cases, examine suspects, inspect evidence, uncover contradictions, and identify the culprit before your attempts run out.

## Technology Stack

- React 19
- TypeScript
- Tailwind CSS
- Vite
- Hono
- Reddit Devvit Web
- Redis

## Requirements

- Node.js 24 or newer
- npm
- A Reddit account connected to the Reddit Developer Platform
- Moderator access to your Devvit test subreddit

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Gitika-27/Lie-or-Lie.git
cd Lie-or-Lie
```

Install dependencies:

```bash
npm ci
```

Authenticate with Reddit:

```bash
npm run login
```

Verify the logged-in account:

```bash
npx devvit whoami
```

## Development

Start a Reddit playtest:

```bash
npm run dev
```

The application uses the subreddit configured under `dev.subreddit` in `devvit.json`.

Changes made during playtesting are reflected in the playtest environment.

## Testing

Run the TypeScript checks:

```bash
npm run test:types
```

Run ESLint:

```bash
npm run lint
```

Run unit tests:

```bash
npm run test:unit
```

Build the production application:

```bash
npm run build
```

## Deployment

Run the deployment checks and upload a private app version:

```bash
npm run deploy
```

## Publishing

When the app is ready for Reddit's review process:

```bash
npm run launch
```

This uploads the app and submits a publishing request for review.

## Gameplay

Lie or Lie features:

- Daily detective mysteries
- Suspect profiles and statements
- Evidence inspection
- Statement comparison
- Investigative hints
- Limited accusation attempts
- Server-validated verdicts
- Investigation scoring and player statistics

Case solutions are maintained on the server and are not included in the public case data sent to the client during an active investigation.