# Akshitha Anand — Portfolio (OBSIDIAN Architecture)

Full-stack developer portfolio built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **MongoDB**, and **Resend**.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and set:
   - `MONGODB_URI` (e.g. `mongodb://localhost:27017/` for local MongoDB)
   - `MONGODB_DB_NAME=portfolio`
   - `MONGODB_COLLECTION_NAME=portfolio`
   - `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (requires verified sender domain in Resend)
   - `CONTACT_TO_EMAIL=akshithaanand.1306@gmail.com`

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Typecheck & Production Build**:
   ```bash
   npm run typecheck
   npm run build
   ```

See [ARCHITECTURE.md](./ARCHITECTURE.md) and [PROJECT_STATUS.md](./PROJECT_STATUS.md) for architectural details and module progress.
