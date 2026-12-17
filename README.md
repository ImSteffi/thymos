# Thymos

Website of Thymos OÜ, a software company in Estonia. Live at [thymos.ee](https://thymos.ee).

Thymos builds three kinds of things:

- **3D & 4D Gaussian splats:** walkable 3D tours and scenes from real captures, processed on a local GPU.
- **AI automation:** agents and pipelines that take manual work off a team.
- **Custom software:** web platforms from idea to production.

The site shows real work behind each of these, one page per project.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Sass (CSS modules)
- English and Estonian copy (`locales/en.json`, `locales/et.json`)
- Contact form API route that sends mail through Resend
- Hosted on Vercel, deployed automatically from `main`

## Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Optional environment variables (put them in `.env.local`, never commit it):

| Variable | Used for |
|---|---|
| `RESEND_API_KEY` | Contact form email. Without it the form API answers 503. |
| `INQUIRY_TO_EMAIL` / `INQUIRY_FROM_EMAIL` | Where form messages go and who they come from. |

## How it was built

Built with Claude Code. A redesign is in progress in my software factory: a GitHub issue is turned into a spec, agents build it on a branch and code, UX and UI reviewers check every round, and I decide what gets merged and goes live.

## Leak guard

This repo holds code, this README and sample data only. Client material and drafts live in a private store outside the repo. A [gitleaks](https://github.com/gitleaks/gitleaks) check (`.gitleaks.toml`) runs on every push and pull request and blocks secrets, personal email addresses, phone numbers and client names. Run it locally before committing:

```bash
npm run leaks      # needs gitleaks or Docker
```

To run it before every commit, add a pre-commit hook:

```bash
printf '#!/bin/sh\nnpm run leaks\n' > .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit
```

## More

The factory and the rest of my work: [github.com/ImSteffi](https://github.com/ImSteffi)

## License

MIT (Thymos OÜ). See [LICENSE](LICENSE).
