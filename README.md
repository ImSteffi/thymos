# Thymos

Website of Thymos OÜ, a software company in Estonia. Live at [thymos.ee](https://thymos.ee).

The site has one page per project: what it is and who it is for.

## Built with

Next.js 16, React 19, TypeScript, Sass. Copy in English and Estonian (`locales/en.json`, `locales/et.json`). The contact form sends mail through Resend. Hosted on Vercel, deployed from `main`.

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

## Leak guard

This repo holds code and sample data only. A [gitleaks](https://github.com/gitleaks/gitleaks) check (`.gitleaks.toml`) runs on every push and pull request and blocks secrets, personal email addresses, phone numbers and client names. Run it locally before committing:

```bash
npm run leaks      # needs gitleaks or Docker
```

To run it before every commit, add a pre-commit hook:

```bash
printf '#!/bin/sh\nnpm run leaks\n' > .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit
```

## License

MIT (Thymos OÜ). See [LICENSE](LICENSE).
