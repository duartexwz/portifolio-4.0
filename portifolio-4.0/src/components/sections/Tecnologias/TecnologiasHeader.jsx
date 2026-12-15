export function TecnologiasHeader({ eyebrow, title, description }) {
  return (
    <header className="ea-section-head ea-wrap flex w-full flex-col items-start pb-10 pt-16 text-left md:pb-14 md:pt-24">
      {" "}
      <p className="ea-eyebrow font-ea-mono text-[12px] uppercase tracking-[0.18em] text-ea-muted">
        {eyebrow}
      </p>
      <h2
        id="tecnologias-title"
        className="ea-section-title font-ea-display mt-4 max-w-3xl text-[clamp(32px,5vw,64px)] font-bold leading-[0.95] tracking-[-0.04em] text-ea-ink"
      >
        {title}
      </h2>
      <p className="ea-section-desc mt-5 max-w-2xl text-[16px] leading-[1.7] text-ea-muted md:text-[18px]">
        {description}
      </p>
    </header>
  );
}
