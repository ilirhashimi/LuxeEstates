export function PropertyCardSkeleton() {
  return (
    <div className="surface-card animate-pulse overflow-hidden rounded-[28px]">
      <div className="h-72 bg-white/10" />
      <div className="space-y-4 p-6">
        <div className="h-4 w-24 rounded-full bg-white/10" />
        <div className="h-8 w-3/4 rounded-full bg-white/10" />
        <div className="h-4 w-1/2 rounded-full bg-white/10" />
        <div className="grid grid-cols-3 gap-3">
          <div className="h-12 rounded-2xl bg-white/10" />
          <div className="h-12 rounded-2xl bg-white/10" />
          <div className="h-12 rounded-2xl bg-white/10" />
        </div>
      </div>
    </div>
  )
}
