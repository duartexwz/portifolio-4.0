import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../../lib/utils'
import './NotchedProjectCard.css'

const DISC = 64
const BLOCK = 80
const FILLET = 28

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  imageAlt = '',
  badge,
  tags = [],
  screen,
  dim = screen ? 0.45 : 0,
  monochrome = false,
  surface = 'var(--color-ea-page)',
  accent,
  accentForeground = '#f6f4f0',
  maxTags = 6,
  className,
  onClick,
}) {
  const tagsVisiveis = tags.slice(0, maxTags)
  const temMais = tags.length > maxTags
  const tone = monochrome
    ? 'grayscale transition-[filter,transform] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0'
    : 'transition-transform duration-500'

  const isExternal = typeof href === 'string' && /^(https?:|mailto:|tel:)/.test(href)

  const handleClick = (e) => {
    if (onClick) {
      onClick(e)
    }
  }

  const sharedClassName = cn(
    'group flex flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ea-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-ea-page)] gap-6',
    className,
  )

  const content = (
    <>
      <div className="relative">
        <div className="relative aspect-4/3 overflow-hidden rounded-[28px] bg-[#e8e2d9]">
          <img
            src={image}
            alt={screen ? '' : imageAlt}
            className={cn(
              'absolute inset-0 h-full w-full object-cover',
              tone,
              !screen && 'group-hover:scale-[1.04]',
            )}
            loading="lazy"
            decoding="async"
          />
          {dim > 0 && (
            <div aria-hidden className="absolute inset-0" style={{ backgroundColor: `rgb(23 20 18 / ${dim})` }} />
          )}
          {screen && (
            <img
              src={screen.src}
              alt={screen.alt}
              className={cn(
                'absolute bottom-0 right-0 w-[82%] origin-bottom-right drop-shadow-[0_18px_40px_rgba(23,20,18,0.35)] group-hover:scale-[1.05]',
                tone,
                screen.className,
              )}
              loading="lazy"
              decoding="async"
            />
          )}
          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-start p-4">
              <span className="ea-project-media-badge !static">{badge}</span>
            </div>
          )}
        </div>

        <div
          aria-hidden
          className="absolute bottom-0 right-0"
          style={{ width: BLOCK, height: BLOCK, borderTopLeftRadius: BLOCK - DISC / 2, background: surface }}
        />
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((pos, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute"
            style={{
              ...pos,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${surface} ${FILLET}px)`,
            }}
          />
        ))}

        <span
          aria-hidden
          className={cn(
            'absolute bottom-0 right-0 flex items-center justify-center rounded-full bg-[#efe9df] text-(--color-ea-ink) transition-[background-color,color,transform] duration-300 group-hover:scale-105',
            accent
              ? 'group-hover:bg-(--card-accent) group-hover:text-(--card-accent-fg)'
              : 'group-hover:bg-(--color-ea-accent) group-hover:text-(--color-ea-page)',
          )}
          style={{
            width: DISC,
            height: DISC,
            '--card-accent': accent,
            '--card-accent-fg': accentForeground,
          }}
        >
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
        </span>
      </div>

      <h3 className="ea-project-title font-ea-display mt-6">{title}</h3>
      {description && <p className="ea-project-desc mt-4">{description}</p>}
      {tags.length > 0 && (
        <ul className="ea-project-tags mt-5">
          {tagsVisiveis.map((t, i) => (
            <li key={`${t}-${i}`} className="ea-project-tag">
              {t}
            </li>
          ))}
          {temMais && (
            <li key="ea-project-tag-more" className="ea-project-tag ea-project-tag-more">
              +{tags.length - maxTags}
            </li>
          )}
        </ul>
      )}
    </>
  )

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClassName}
        onClick={handleClick}
      >
        {content}
      </a>
    )
  }

  return (
    <Link
      to={href || '#'}
      className={sharedClassName}
      onClick={handleClick}
    >
      {content}
    </Link>
  )
}

export default NotchedProjectCard
