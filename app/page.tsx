import Link from 'next/link';
import Image from 'next/image';
import { cms } from '@/lib/cms';
import { site } from '@/lib/utils';
import Hero from '@/components/Hero';
import PropertyGrid from '@/components/PropertyGrid';
import Reveal from '@/components/Reveal';

const services = [
  {
    title: 'Buy',
    href: '/buy',
    body: 'Acquire freehold homes, villas and apartments in Dubai’s most desirable communities, with full conveyancing support.',
  },
  {
    title: 'Rent',
    href: '/rent',
    body: 'Furnished and unfurnished leasing across the city — from Marina lofts to Emirates Hills mansions.',
  },
  {
    title: 'Partnership',
    href: '/partnership',
    body: 'Co-invest in managed, income-producing assets with transparent structures and audited distributions.',
  },
];

export default async function HomePage() {
  const [featured, testimonials] = await Promise.all([
    cms.getFeatured(6),
    cms.getTestimonials(),
  ]);

  return (
    <>
      <Hero />

      {/* Services */}
      <section className="container-x py-24">
        <Reveal>
          <p className="eyebrow">What we do</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-sand-50">
            Three ways to own a piece of Dubai.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <Link
                href={s.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-sand-200/10 bg-ink-800 p-8 transition-all duration-500 hover:border-gold/40 hover:bg-ink-700"
              >
                <div>
                  <span className="font-display text-6xl text-ink-600 transition-colors group-hover:text-gold/30">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-sand-50">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-sand-100/60">{s.body}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm text-gold">
                  Discover
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured listings */}
      <section className="container-x py-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="mt-3 font-display text-4xl text-sand-50">Signature listings</h2>
          </div>
          <Link href="/properties" className="btn-ghost">
            View all properties
          </Link>
        </Reveal>
        <div className="mt-12">
          <PropertyGrid properties={featured} priorityCount={3} />
        </div>
      </section>

      {/* Editorial split */}
      <section className="container-x py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80"
              alt="A modern Dubai residence interior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">The Marasi approach</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-sand-50">
              A boutique service, built on discretion and local depth.
            </h2>
            <p className="mt-6 leading-relaxed text-sand-100/65">
              We are deliberately small. Every client works directly with a senior
              advisor who knows each tower, each frond and each community — and who
              negotiates with your interests, and only yours, in mind.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Off-market access to Dubai’s most exclusive addresses',
                'End-to-end support: legal, mortgage, and handover',
                'Transparent, conflict-free representation',
              ].map((point) => (
                <li key={point} className="flex gap-3 text-sand-100/80">
                  <span className="mt-1 text-gold">—</span>
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-ghost mt-10">
              About Marasi Estates
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-sand-200/10 bg-ink-800">
        <div className="container-x py-24">
          <Reveal>
            <p className="eyebrow">Clients</p>
            <h2 className="mt-3 font-display text-4xl text-sand-50">In their words</h2>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <figure className="flex h-full flex-col rounded-2xl border border-sand-200/10 p-8">
                  <span className="font-display text-5xl leading-none text-gold/40">“</span>
                  <blockquote className="mt-2 flex-1 leading-relaxed text-sand-100/80">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-sand-200/10 pt-5">
                    <span className="block font-display text-sand-50">{t.name}</span>
                    <span className="text-xs uppercase tracking-wider text-sand-100/40">
                      {t.role}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-28">
        <Reveal className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-ink-700 to-ink-800 px-8 py-20 text-center">
          <p className="eyebrow">Begin the search</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight text-sand-50 sm:text-5xl">
            Tell us what home means to you in Dubai.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sand-100/65">
            Share your brief and a senior advisor will return a curated shortlist —
            often including listings you won’t find anywhere else.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Start a conversation
            </Link>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="btn-ghost">
              {site.phone}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
