export function Avatar() {
  return (
    <div className="group relative size-36 shrink-0">
      <div className="absolute -inset-px rounded-lg bg-gradient-to-br from-accent/50 via-accent-secondary/30 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative size-full overflow-hidden rounded-lg border border-white/5 bg-bg-surface">
        <img
          src="/isaac-headshot.png"
          alt="Isaac Idibia"
          width={144}
          height={144}
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  )
}
