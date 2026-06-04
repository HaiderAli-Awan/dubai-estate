import type { Metadata } from 'next';
import { site } from '@/lib/utils';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Contact Marasi Estates',
  description:
    'Speak with a senior Dubai real estate advisor about buying, renting or co-investing in property.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s find your place in Dubai"
        description="Tell us what you’re looking for and a senior advisor will respond — usually within one business day — with a tailored shortlist."
      />

      <section className="container-x grid gap-12 pb-24 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-8">
          <div>
            <h3 className="eyebrow">Office</h3>
            <p className="mt-2 leading-relaxed text-sand-100/70">{site.address}</p>
          </div>
          <div>
            <h3 className="eyebrow">Call</h3>
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="mt-2 block font-display text-2xl text-sand-50 hover:text-gold"
            >
              {site.phone}
            </a>
          </div>
          <div>
            <h3 className="eyebrow">Email</h3>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 block text-sand-100/70 hover:text-gold"
            >
              {site.email}
            </a>
          </div>
          <div>
            <h3 className="eyebrow">Hours</h3>
            <p className="mt-2 text-sand-100/70">
              Sunday – Thursday, 9:00 – 18:00 GST
              <br />
              Saturday by appointment
            </p>
          </div>
          <div className="rounded-2xl border border-sand-200/10 bg-ink-800 p-6">
            <p className="text-sm leading-relaxed text-sand-100/60">
              Prefer to talk? Call us directly and we’ll arrange viewings around your
              schedule — including private, after-hours appointments.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-sand-200/10 bg-ink-800/60 p-8">
            <ContactForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
