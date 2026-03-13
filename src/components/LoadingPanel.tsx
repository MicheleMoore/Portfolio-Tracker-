export function LoadingPanel() {
  return (
    <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
      <div className="h-6 w-48 animate-pulse rounded-full bg-black/10" />
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="h-28 animate-pulse rounded-[1.5rem] bg-black/10" />
        <div className="h-28 animate-pulse rounded-[1.5rem] bg-black/10" />
        <div className="h-28 animate-pulse rounded-[1.5rem] bg-black/10" />
      </div>
      <div className="mt-6 h-80 animate-pulse rounded-[1.75rem] bg-black/10" />
    </div>
  );
}
