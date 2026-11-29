# Compassion for Elders Foundation — Website Preview

Official first-stage preview website for **Compassion for Elders Foundation**, a registered Nigerian non-governmental organization (NGO).

## Official Organization Details

- **Registered Name:** Compassion for Elders Foundation
- **CAC Registration Number:** `7317404`
- **Registration Date:** 28 January 2024
- **Registration Authority:** Corporate Affairs Commission, Nigeria

## Tech Stack

- **Framework:** Next.js (App Router, static export configured for zero-cost static hosting)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React (`lucide-react`)
- **Typography:** Lora (headings) & DM Sans (body) via `next/font/google`

## Project Structure

```text
app/
  gallery/page.tsx       # Full gallery preview route with category filtering
  globals.css            # Theme tokens, accessible validation & dialog drawer styles
  icon.svg               # Temporary typographic brand favicon
  layout.tsx             # Root metadata, fonts, Navbar & Footer shell
  page.tsx               # Homepage composing all core sections
components/
  AboutSection.tsx
  ActivitiesSection.tsx
  ContactSection.tsx
  Footer.tsx
  GalleryGrid.tsx        # Reusable grid + accessible modal lightbox
  GalleryPreviewSection.tsx
  GetInvolvedSection.tsx
  Hero.tsx
  MissionVisionSection.tsx
  Navbar.tsx             # Responsive header + native <dialog> mobile drawer
data/
  gallery.ts             # Typed gallery schema ready for Supabase/CMS integration
  organization.ts        # Centralized editable organization copy & placeholders
public/
  images/
    hero/                # Hero imagery
    about/               # About section imagery
    gallery/             # Gallery sample imagery (easily replaceable)
```

## Getting Started

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Lint & Type Check

```bash
npm run lint
npx tsc --noEmit
```

### Build Production Static Output

```bash
npm run build
```

Because `output: "export"` is configured in `next.config.ts`, `npm run build` generates a static site in the `out/` directory ready for Cloudflare Pages or any static web host.

## Editing Content & Replacing Sample Images

1. **Proposed Copy & Contact Placeholders:** Update `data/organization.ts` to replace placeholder phone numbers, email addresses, office address, social links, or finalize the proposed Mission, Vision, and Activity descriptions.
2. **Gallery & Section Imagery:** Replace files inside `public/images/hero/`, `public/images/about/`, and `public/images/gallery/`, and update captions/metadata in `data/gallery.ts` and `data/organization.ts`.

## Notes on Phase 1 Preview Scope & Future Phase 2

- **Contact Form:** Client-side validation and accessibility announcements are active, but live message delivery is intentionally not connected yet. Connect a service such as Resend, Formspree, or a Supabase Edge Function in Phase 2.
- **Donation / Support Links:** No payment gateway or bank details are published until confirmed by the Foundation.
- **Admin & Dynamic Gallery (Phase 2):** `data/gallery.ts` uses a structured `GalleryItem` model (`id`, `src`, `alt`, `caption`, `category`, `published`, `displayOrder`, `isSample`) so it can transition directly to a Supabase database and Storage bucket with authenticated admin upload, captioning, publish/unpublish, and delete controls.
