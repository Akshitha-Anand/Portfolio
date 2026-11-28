export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-electric-500/25 border-t-electric-500" />
        <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
          Loading Portfolio...
        </p>
      </div>
    </div>
  );
}
