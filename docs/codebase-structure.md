# Codebase Structure

## Overview

BĐS Landing Page - Real estate landing page for lead capture with SEO optimization.

## Directory Structure

```
/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/leads/          # Lead submission API
│   │   ├── du-an/[slug]/       # SEO project pages
│   │   ├── lp/[slug]/          # Ads landing pages (noindex)
│   │   ├── layout.tsx          # Root layout with tracking
│   │   ├── page.tsx            # Homepage
│   │   ├── sitemap.ts          # Dynamic sitemap
│   │   └── robots.ts           # Robots.txt config
│   ├── components/
│   │   ├── forms/              # Form components
│   │   │   └── lead-form.tsx   # Lead capture form
│   │   ├── layout/             # Layout components
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   └── floating-actions.tsx
│   │   ├── tracking/           # Analytics components
│   │   │   ├── google-analytics.tsx
│   │   │   └── meta-pixel.tsx
│   │   └── ui/                 # Reusable UI components
│   │       ├── button.tsx
│   │       └── input.tsx
│   └── lib/
│       ├── prisma.ts           # Prisma client
│       ├── projects-data.ts    # Static project data
│       ├── utils.ts            # Utility functions
│       └── validations.ts      # Zod schemas
├── prisma/
│   └── schema.prisma           # Database schema
├── public/                     # Static assets
└── docs/                       # Documentation
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **Database**: PostgreSQL + Prisma 5
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Page Types

### SEO Pages (`/du-an/[slug]`)
- Server-side rendered (SSG)
- Full SEO metadata
- JSON-LD structured data
- Indexed by search engines

### Ads Pages (`/lp/[slug]`)
- Client-side rendered
- No index/follow
- Conversion-optimized
- Countdown timer & popups

## Environment Variables

```env
DATABASE_URL=           # PostgreSQL connection
NEXT_PUBLIC_BASE_URL=   # Site URL for sitemap
NEXT_PUBLIC_GA_ID=      # Google Analytics ID
NEXT_PUBLIC_META_PIXEL_ID=  # Meta Pixel ID
TELEGRAM_BOT_TOKEN=     # Telegram notifications
TELEGRAM_CHAT_ID=       # Telegram chat ID
```
