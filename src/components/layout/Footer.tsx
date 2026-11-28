import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-obsidian-950/80 py-8 text-center text-xs text-slate-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}. All rights reserved.
        </p>
        <p className="font-mono text-[11px] text-slate-500">
          OBSIDIAN Architecture &middot; Next.js &middot; TypeScript &middot; MongoDB
        </p>
      </div>
    </footer>
  );
}
