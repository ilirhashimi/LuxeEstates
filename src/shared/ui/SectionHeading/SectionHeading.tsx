type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--color-text-primary)] md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-[var(--color-text-secondary)] md:text-lg">{description}</p>
      ) : null}
    </div>
  )
}
