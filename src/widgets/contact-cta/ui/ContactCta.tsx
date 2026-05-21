import EastRoundedIcon from '@mui/icons-material/EastRounded'

export function ContactCta() {
  return (
    <section className="surface-card overflow-hidden rounded-[32px] px-8 py-8 md:px-12 md:py-10">
      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center xl:gap-10">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Private advisory</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[var(--color-text-primary)] md:text-4xl xl:text-5xl">
            Let us curate the next property shortlist for your lifestyle or portfolio.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-[var(--color-text-secondary)]">
            Every inquiry is handled directly by the agency. Share your criteria and we will respond with tailored
            options from our current collection.
          </p>
        </div>
        <div className="justify-self-start md:justify-self-end">
          <a
            className="inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white transition hover:-translate-y-1 hover:shadow-2xl"
            href="mailto:hello@luxe-estates.example?subject=Private%20Real%20Estate%20Inquiry"
          >
            Contact the agency
            <EastRoundedIcon fontSize="small" />
          </a>
        </div>
      </div>
    </section>
  )
}
