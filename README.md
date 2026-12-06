# hemanthkonduri

Personal developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS**, **GSAP (`ScrollTrigger`)**, **Lenis**, **Framer Motion**, **Neon Serverless Postgres**, and **Nodemailer**.

## Features

- **Pages**: `/` (Hero, Engineering Showcase, Horizontal Works Rail, Certificates Pinboard), `/works` (Stacked Cards, Floating-Cover Archive, Engineering Lab, Full-Screen Case Study View), `/about` (Snapshot, Tech Stack Marquee, Education, Approach & Values), `/resume` (Web CV + Print-to-PDF), `/contact`, `/privacy-policy`, and `/data-request` (DPDP Act, 2023).
- **Motion & Chrome**: GSAP animated preloader, scroll-morphing navbar, curtain-reveal footer, and Quick Info slide-over drawer.
- **Backend**: `POST /api/contact` and `POST /api/data-request` backed by Neon Postgres (`sql/schema.sql`) and themed HTML email delivery via Gmail + App Password (`src/lib/mailer.ts`).

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your credentials:
   ```env
   DATABASE_URL="postgresql://..."
   GMAIL_USER="your-gmail@gmail.com"
   GMAIL_APP_PASSWORD="xxxx xxxx xxxx xxxx"
   CONTACT_NOTIFY_EMAIL="your-gmail@gmail.com"
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
