# Stackwork

Public website and secure client portal for Stackwork, live at [stackworkhq.com](https://stackworkhq.com).

## Where things are

| What | Where |
|---|---|
| Services, projects, FAQ, contact details | `src/content/site.ts` |
| Public pages | `src/app/(marketing)` |
| Public site styles | `src/app/(marketing)/site.css` |
| Client portal | `src/app/(portal)` and `src/app/api/portal` |
| Project screenshots | `public/images/projects` |
| Database schema and policies | `supabase_setup.sql` |

To add a project or change a service, edit `src/content/site.ts`. Every page, the contact form and the search-engine data update from it.

## Run it

```bash
npm install
npm run dev
```

Copy `.env.local.example` to `.env.local` and fill in the values. The same variables must be set in Vercel.

## Stack

Next.js 16, React 19, TypeScript, Supabase (portal), EmailJS (contact form), Google Analytics 4, Vercel.
