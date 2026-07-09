export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-xs text-text-muted sm:flex-row">
        <p>
          <span className="text-accent">const</span> year = {year};
        </p>
        <p>Designed &amp; developed by Isaac Idibia.</p>
      </div>
    </footer>
  )
}
