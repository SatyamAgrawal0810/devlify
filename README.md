# Devlify — Full Stack & AI Agency Website

A production-ready Next.js 14 agency website with dark editorial aesthetic, smooth animations, admin panel, and enquiry management system.

## Features

- **5 Pages**: Home, Projects, Services, Contact, Admin
- **Admin Panel** with password protection, enquiry inbox, read/unread status, delete
- **Contact Form** with service selection, budget picker, form validation
- **Dark editorial design** inspired by astry.agency — using Fraunces serif + DM Sans
- **Custom cursor** with hover states
- **Scroll reveal animations** throughout
- **Marquee ticker** for tech stack showcase
- **Responsive** — mobile, tablet, desktop
- **8 real projects** with images, tags, descriptions
- **Custom accent color** — electric lime `#c8ff00`
- **Noise texture** overlay for premium feel
- **CI/CD ready** — standard Next.js build

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion ready
- File-based enquiry storage (upgrade to DB in production)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, services, featured projects, sprint model, tech stack |
| `/projects` | All 8 projects with alternating layout |
| `/services` | Detailed services list with process steps |
| `/contact` | Enquiry form with service & budget selectors |
| `/admin` | Protected admin panel (password: `devlify2024`) |

## Admin Panel

Visit `/admin` and enter password `devlify2024` (change in `src/app/admin/page.tsx`).

Features:
- Stats dashboard (total, unread, this month)
- Filter by all / new / read
- Click to view full enquiry details
- Mark as read / delete
- One-click email reply

## Enquiry Storage

Enquiries are stored in `src/data/enquiries.json`. For production, replace `src/lib/enquiries.ts` with a database adapter (Postgres, MongoDB, etc.).

## Customization

- **Colors**: Edit CSS variables in `src/app/globals.css`
- **Projects**: Edit `src/lib/projects.ts`
- **Services**: Edit `src/app/services/page.tsx`
- **Admin password**: Change `PASSWORD` const in `src/app/admin/page.tsx`
- **Contact email**: Update in `src/app/contact/page.tsx`

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

```bash
npx vercel
```

---

Built with ❤️ by Devlify · [devlify.dev](https://devlify.dev)
