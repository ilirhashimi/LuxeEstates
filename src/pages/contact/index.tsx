import CallOutlinedIcon from '@mui/icons-material/CallOutlined'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'

import { SeoHead } from '@/shared/seo/SeoHead'
import { PageTransition } from '@/shared/ui/PageTransition/PageTransition'
import { SectionHeading } from '@/shared/ui/SectionHeading/SectionHeading'

const contactDetails = [
  {
    icon: PlaceOutlinedIcon,
    label: 'Office',
    value: 'Blloku Business Residence, Tirana',
  },
  {
    icon: CallOutlinedIcon,
    label: 'Phone',
    value: '+355 69 700 1000',
  },
  {
    icon: EmailOutlinedIcon,
    label: 'Email',
    value: 'hello@luxe-estates.example',
  },
]

export function ContactPage() {
  return (
    <PageTransition>
      <SeoHead
        title="Contact Luxe Estates"
        description="Get in touch with Luxe Estates for private viewings, acquisition advice, and curated property opportunities."
        pathname="/contact"
      />

      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Contact"
            title="Private, direct communication with the agency team."
            description="There are no user accounts or public submissions. Each property inquiry opens directly in your mail client and is handled by our advisors."
          />
          <div className="surface-card rounded-[32px] overflow-hidden">
            <img
              alt="Luxe Estates office lounge"
              className="h-[26rem] w-full object-cover"
              src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80"
            />
          </div>
        </div>

        <aside className="surface-card rounded-[32px] p-8">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-secondary)]">Agency details</p>
          <div className="mt-8 space-y-4">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-[24px] border border-[var(--color-border)] p-5">
                <div className="flex items-center gap-3 text-[var(--color-text-primary)]">
                  <Icon fontSize="small" />
                  <span className="text-sm uppercase tracking-[0.26em] text-[var(--color-text-secondary)]">{label}</span>
                </div>
                <p className="mt-3 text-lg font-medium">{value}</p>
              </div>
            ))}
          </div>
          <a
            className="mt-8 inline-flex w-full items-center justify-center rounded-[20px] bg-[var(--color-primary)] px-6 py-4 text-sm font-semibold uppercase tracking-[0.26em] text-white transition hover:-translate-y-1"
            href="mailto:hello@luxe-estates.example?subject=General%20Agency%20Inquiry"
          >
            Email the agency
          </a>
        </aside>
      </section>
    </PageTransition>
  )
}
