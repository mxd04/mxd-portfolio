export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora-bg absolute inset-0 opacity-90" />
      <div className="animate-float-slow absolute -left-24 top-24 size-72 rounded-full bg-primary/25 blur-3xl" />
      <div className="animate-float-slow-rev absolute right-[-6rem] top-1/3 size-96 rounded-full bg-chart-2/20 blur-3xl" />
      <div className="animate-float-slow absolute bottom-10 left-1/3 size-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_0%,transparent_40%,oklch(0.12_0.04_295/0.7)_100%)]" />
    </div>
  )
}