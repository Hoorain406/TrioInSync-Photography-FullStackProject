# TrioInSync Photography — Assignment 3 full-stack upgrade

## Course and group

- **Course:** CS4032 Web Programming, BS Cyber Security, Semester 4, Fall 2026
- **Topic:** Photography Portfolio
- **Members:** Hoorain Afroze (24i-2043), Ayesha Ishtiaq (24i-6559), Hafsah Yasir (24i-2069)

## Overview

This Next.js 16 App Router project turns the Assignment 3 portfolio into a MongoDB-backed photography studio. Public pages read photographs and services through Prisma Server Components. Client booking and contact forms save to MongoDB. Credentials use bcrypt password hashes and signed, HTTP-only sessions.

## Roles

| Role | Permissions | Workspace |
|---|---|---|
| Admin | Manage accounts and roles; create, edit, delete and upload photographs; review/update/delete bookings; read and delete client messages | `/admin` |
| Photographer | Edit existing photograph content and image URLs | `/photographer` |
| Client | Submit bookings and contact messages; read only their own records; save favourites | `/dashboard` |

Role registration is closed to public signups. New registrations and Google sign-ins receive the CLIENT role. Only an admin can promote an account.

## Setup

Requires Node.js compatible with Next.js 16 and a MongoDB database configured as a replica set (MongoDB Atlas is suitable).

```bash
npm install
```

Copy `.env.example` to `.env` and set `DATABASE_URL` and a unique `AUTH_SECRET` of at least 32 characters. For Google OAuth, add Google OAuth client credentials and register `http://localhost:3000/api/auth/google/callback` as an authorized redirect URI.

```bash
npm run db:push
npm run db:seed
npm run dev
```

Open http://localhost:3000. `npm run build` creates the production build and `npm start` runs it.

### MongoDB schema updates

The assignment brief asks for Prisma migrations. Prisma Migrate does not support MongoDB; this project uses the supported `prisma db push` workflow. The committed schema change history is in [docs/database-changes.md](docs/database-changes.md). MongoDB must be running as a replica set for transactions and relation writes. See [Prisma’s MongoDB quickstart](https://www.prisma.io/docs/v7/prisma-orm/quickstart/mongodb) for details.

## Demo logins

The seed resets these demo account passwords when run. Change them before deploying.

| Role | Email | Password |
|---|---|---|
| Admin | `admin@test.com` | `Admin@123` |
| Photographer | `photographer@test.com` | `Photo@123` |
| Client | `user@test.com` | `User@123` |

The seed creates 20 photographs, five services, and these three accounts. A sample client starts with three saved photographs.

## Routes

| Route | Access | Purpose |
|---|---|---|
| `/`, `/about`, `/portfolio`, `/portfolio/[slug]`, `/services` | Public | Studio and photo gallery, loaded from MongoDB |
| `/contact` | Public page; signed-in client submits | Contact form |
| `/login`, `/register` | Public | Email/password authentication and optional Google OAuth |
| `/dashboard` | Client | Own bookings, messages, and session request links |
| `/photographer` | Photographer or Admin | Edit existing photo records |
| `/admin` | Admin only | Account roles, bookings, messages, and full photo management |
| `/api/photos*` | Public reads; role-protected writes | Gallery CRUD, search, and admin image upload |
| `/api/bookings*`, `/api/contact-messages*`, `/api/favorites` | Authenticated, role and ownership checked | Client requests and staff management |

The root `proxy.ts` performs the initial session redirect. Protected pages, Route Handlers, and Server Actions verify the current database user and role again. Record lookups for client bookings/messages include the signed-in user's ID. After an admin changes an account's role, that account should sign out and back in to refresh the proxy session.

## API documentation

See [docs/api.md](docs/api.md) for methods, access roles, request bodies, responses, status codes, and error shapes. Dynamic endpoints support full photo CRUD and booking management. Gallery search accepts `q`, `category`, `page`, and `limit`.

## Image uploads

Admins can upload JPG, PNG, or WebP images up to 8 MB from `/admin`. Files are written under `public/uploads`. This works for local development; a deployment with ephemeral storage needs a durable object store before uploads can persist across deploys.

## OAuth

Google OAuth is optional. Configure `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`; new OAuth accounts become clients, while existing accounts keep their assigned role. The callback uses a state cookie and verifies Google’s email confirmation.

## Database diagram

See [docs/erd.png](docs/erd.png) and [docs/database-changes.md](docs/database-changes.md).

## Contributions

| Member | Assignment 3 contribution | Full-stack extension |
|---|---|---|
| Hoorain Afroze | Shared layout, navigation, home, about, visual design | Authentication and role-aware navigation |
| Ayesha Ishtiaq | Portfolio, categories, search/filtering, photo details | Prisma photo model, gallery APIs, admin/photographer workspaces |
| Hafsah Yasir | Contact form, validation, favorites and stateful UI | Persistent client forms, messages, bookings, and favorites |

## AI tools

Codex was used to implement the full-stack upgrade and prepare setup and API documentation. No AI service is called by the app.

## Demo video

The group has not supplied a demo video URL yet. Add the submitted video link here before final hand-in.

## Deploy to Vercel

1. Push this repository to GitHub and import it in Vercel. The project root is the repository root. Vercel detects Next.js; use `npm run build` as the build command.
2. Create a MongoDB Atlas database configured as a replica set, allow connections from Vercel (or use Atlas network access appropriate for your deployment), and copy its connection string.
3. In Vercel **Project Settings → Environment Variables**, set `DATABASE_URL` and a unique `AUTH_SECRET` with at least 32 characters for Production, Preview, and Development as needed. Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` only if enabling Google sign-in. Set Google’s authorized callback URL to `https://<your-domain>/api/auth/google/callback`.
4. Before the first deployment, apply the schema to the hosted database with `DATABASE_URL=<atlas-connection-string> npm run db:push` from a trusted local terminal. Use a shell-specific environment variable assignment on Windows. Seed only if you intentionally want the demo accounts and sample records: `npm run db:seed` resets the three demo passwords listed above. Do not seed a public production database with these known credentials.
5. Deploy from Vercel and assign the production domain. Confirm sign-in, booking, contact, favorites, and role-based pages against the production database.

### Production image uploads

The admin upload route currently writes files to `public/uploads`, which works in local development. Vercel’s deployment filesystem is ephemeral, so uploaded files are not durable across deployments or server instances. Before relying on uploads in production, configure a durable object store and adapt the upload route to store and return its permanent URL. Existing Unsplash photo URLs continue to work without this change.

This repository contains no live deployment credentials and does not claim a live deployment.

## Existing project links

- GitHub: https://github.com/Hoorain406/TrioInSync-Photography
- Assignment 3 deployment: https://trioinsync-photography.vercel.app
