export function LoadingSkeleton({ lines = 4 }: { lines?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className="h-28 animate-pulse rounded-3xl border border-white/5 bg-slate-900/80"
        />
      ))}
    </div>
  );
}
