export function TecnologiasHeader({ eyebrow, title, description }) {
  return (
    <header className="tecnologias-header mx-auto w-full max-w-6xl px-6 pb-10 pt-16 md:px-10 md:pb-14 md:pt-24">
      <p className="font-ea-mono text-[12px] uppercase tracking-[0.18em] text-ea-muted">
        {eyebrow}
      </p>
      <h2 id="tecnologias-title" className="font-ea-display mt-4 max-w-3xl text-[clamp(32px,5vw,64px)] font-bold leading-[0.95] tracking-[-0.04em] text-ea-ink">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-ea-muted md:text-[18px]">
        {description}
      </p>
    </header>
  )
}
