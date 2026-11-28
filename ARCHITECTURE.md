# Architecture Overview — Akshitha Anand Portfolio (OBSIDIAN)

## 1. Technology Stack & Rationale

- **Next.js 15 (App Router) + React 19 + TypeScript**:
  Provides hybrid static/dynamic rendering, first-class SEO metadata, and co-located secure server-side API Route Handlers (`src/app/api/*`) without needing a separate Express backend for standard web operations.
- **Tailwind CSS (Obsidian Design System)**:
  Enforces consistent spacing, responsive breakpoints (`xs` through `2xl`), Electric Blue accent tokens (`#00d2ff`, `#38bdf8`, `#2563eb`), and typography (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **Framer Motion**:
  Powers hardware-accelerated reveal and layout transitions (`src/components/animations/Reveal.tsx`) while respecting `prefers-reduced-motion`.
- **MongoDB (`mongodb` official driver)**:
  Persists contact submissions in the `portfolio` database and `portfolio` collection (`src/lib/db/mongodb.ts`) with connection pooling cached across hot reloads.
- **Resend (`resend`)**:
  Server-side transactional email delivery (`src/lib/email.ts`) so API credentials never reach the client bundle.
- **FastAPI (Conditional / Future Microservice)**:
  Not deployed in Module 1 because all current portfolio data, contact persistence, and assistant queries run natively in TypeScript/Node.js. FastAPI should be introduced as a separate Python service only if live Python ML model inference (e.g., ChemGuard hazard prediction endpoints) is connected in a later module.

## 2. Folder Structure

```text
src/
├── app/                    # App Router pages, layout, error/loading boundaries, API routes
│   ├── api/
│   │   ├── assistant/      # Grounded AI portfolio assistant endpoint
│   │   └── contact/        # Secure contact submission & retry endpoints
│   ├── error.tsx           # Global route error boundary
│   ├── loading.tsx         # Global route loading boundary
│   ├── globals.css         # Obsidian CSS variables, surface styles & grid backdrop
│   ├── layout.tsx          # Root HTML shell & metadata
│   └── page.tsx            # Portfolio entry page
├── components/
│   ├── animations/         # Framer Motion wrappers (Reveal.tsx)
│   ├── layout/             # Shared layout shells (Footer.tsx)
│   ├── ui/                 # Reusable UI primitives (SectionHeading.tsx)
│   └── *.tsx               # Feature sections (Navbar, HeroPortrait, Experience, Projects, Contact, Assistant)
├── data/                   # Editable structured content layer (profile.ts, experience.ts, projects.ts)
├── lib/
│   ├── db/mongodb.ts       # MongoDB client singleton & DB/collection defaults
│   ├── contact-security.ts # Sanitization, IP rate limiting, duplicate hash checks
│   └── email.ts            # Resend email integration
├── services/
│   └── ai/assistant.ts     # Grounded AI assistant service
├── types/
│   └── portfolio.ts        # Shared TypeScript interfaces
└── utils/
    └── cn.ts               # Class-name helper
```

## 3. Security & Data Integrity

1. **No Client Secrets**: `MONGODB_URI`, `RESEND_API_KEY`, and `CONTACT_RETRY_SECRET` are read strictly inside server-side routes.
2. **Defense-in-Depth Contact Pipeline**: Honeypot field -> IP rate limit -> field sanitization & validation -> SHA-256 duplicate check -> MongoDB insert -> Resend delivery -> honest status reporting + protected retry queue.
