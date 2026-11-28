# Deployment Guide — Akshitha Anand Portfolio

Recommended stack: **Vercel** (Next.js) + **MongoDB Atlas** + **Resend** (transactional email).

## 1. Required Environment Variables

Configure these in Vercel Project Settings -> Environment Variables (and `.env.local` for local testing):

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `MONGODB_URI` | Yes (for contact DB) | MongoDB Atlas connection string (`mongodb+srv://...`) or local `mongodb://localhost:27017/` |
| `MONGODB_DB_NAME` | No (default `portfolio`) | Target MongoDB database name |
| `MONGODB_COLLECTION_NAME` | No (default `portfolio`) | Target MongoDB collection name |
| `RESEND_API_KEY` | Yes (for email alerts) | Resend server-side API key |
| `CONTACT_FROM_EMAIL` | Yes (for email alerts) | Verified sender email (e.g. `Portfolio <contact@yourdomain.com>`) |
| `CONTACT_TO_EMAIL` | Yes | `akshithaanand.1306@gmail.com` |
| `CONTACT_RETRY_SECRET` | Recommended | Secret token authorizing `POST /api/contact/retry` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Production base URL for `sitemap.xml`, `robots.txt`, and Open Graph tags |
| `GEMINI_API_KEY` / `OPENAI_API_KEY` | Optional | Enables live LLM responses in AI Assistant & Code Intelligence |
| `ML_SERVICE_URL` | Optional | FastAPI Python inference endpoint for ML Playground |

## 2. Domain & Resend Verification

1. Add your custom domain in **Resend -> Domains**.
2. Add the DNS **SPF** (`TXT`) and **DKIM** (`TXT`/`CNAME`) records at your DNS provider.
3. Wait until Resend shows the domain as **Verified**, then set `CONTACT_FROM_EMAIL` to an address on that domain.

## 3. Build Commands

- Typecheck: `npm run typecheck`
- Lint: `npm run lint`
- Production Build: `npm run build`
- Start Production Server: `npm run start`

## 4. Production Verification Checklist

- [ ] Place `public/Akshitha_Anand_Resume.pdf` and test `GET /api/resume`.
- [ ] Verify `GET /api/health` returns `mongoConfigured: true`, `emailConfigured: true`, `resumeAvailable: true`.
- [ ] Submit a test message through `#contact` and confirm it appears in MongoDB (`portfolio.portfolio`) and arrives at `akshithaanand.1306@gmail.com`.
- [ ] Verify `/sitemap.xml`, `/robots.txt`, and all `/projects/[slug]` routes return HTTP 200.
- [ ] Verify desktop, tablet, and mobile viewports have no horizontal overflow.
