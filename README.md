# Quantum Tek Systems website

Built with Next.js, React, Tailwind CSS, and Three.js.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Checks: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.

## Set up contact form email (EmailJS)

1. In EmailJS, create a template. Set **To Email** to `{{to_email}}`, **Reply To** to `{{reply_to}}`, and **Subject** to `{{subject}}`.
2. Put these in the body: `{{from_name}}`, `{{company}}`, `{{phone}}`, `{{inquiry_type}}`, `{{project}}`, `{{message}}`.
3. In **Account > Security**, allow API requests from non-browser applications. The form sends from the server.
4. Add all four `EMAILJS_` values from `.env.example` to `.env.local`, and to your hosting provider.

Until all four are set, the form tells visitors it cannot send and offers email instead.

## Deploy on Vercel

Import the repository and add the values from `.env.example` under **Environment Variables**. Leave `ADMIN_DEMO_ENABLED` and `DEMO_CONTENT_ENABLED` empty. Redeploy after changing a value.

## Change content

| What | File |
| --- | --- |
| Company details | `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Industries | `src/data/industries.ts` |
| Technology map | `src/data/technologies.ts` |
| Articles, jobs, case studies | `src/data/content.ts` |
| Photos, clips, and their credits | `src/data/media.ts` |
| Artwork | `src/components/art/scenes.tsx` |

## Before launch

- Confirm each service and industry, then set `confirmed: true`.
- Confirm the mission, values, and work principles on the Home, About, and Careers pages.
- Have a lawyer complete the Privacy and Terms pages.
- The `/admin` pages are a demo with no login. Add server-side sign-in before connecting real data.
