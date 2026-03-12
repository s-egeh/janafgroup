# J&A Nexus Limited – Full Stack Website

Production-ready site for **J&A Nexus Limited** (Logistics, Transportation, Energy Haulage, Packaging) – Tema Community 25, Golf Junction, Ghana.

## Stack

- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes
- **Database:** MongoDB (Mongoose)
- **Email:** Nodemailer (e.g. Gmail SMTP)

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment**
   - Copy `.env.example` to `.env`
   - Set `MONGODB_URI` for saving contact/quote records (optional).
   - Set `SMTP_USER` and `SMTP_PASS` to send emails (set `CONTACT_EMAIL` or defaults to contact@jandnexus.com) (use an [App Password](https://support.google.com/accounts/answer/185833) for Gmail).

3. **Logo and hero images**
   - Place your logo as **`public/Nexus.png`** (horizontal layout with airplane, truck, ship).
   - Optional hero images (for the slider): `public/hero-logistics.jpg`, `public/hero-energy.jpg`, `public/hero-packaging.jpg`. If missing, gradient backgrounds are used.

4. **Run**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Features

- **Sticky header** with logo and nav: Home, Services, About, Contact, Request Quote
- **Hero slider** with crossfade backgrounds and staggered text fade-in (Framer Motion)
- **Services** grid (4 core services with Lucide icons)
- **About / location** (Tema Community 25, Golf Junction)
- **Contact form** → `POST /api/contact` (validates, saves to DB, emails your configured contact address)
- **Quote form** → `POST /api/quote` (weight, pickup, drop-off; same flow)

## API

- `POST /api/contact` – Body: `name`, `email`, `service`, `cargoDetails`, `message`
- `POST /api/quote` – Body: `name`, `email`, `weight`, `pickupLocation`, `dropOffLocation`, `message`

Brand colors: Navy `#1d2753`, Cyan `#00a0e3`.
