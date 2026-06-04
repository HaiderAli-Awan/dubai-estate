import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'About Marasi Estates',
  description:
    'A Dubai real estate boutique built on discretion, local depth and conflict-free representation across sale, rental and partnership.',
  alternates: { canonical: '/about' },
};

const values = [
  {
    title: 'Discretion',
    body: 'Many of our finest mandates never reach the public market. Confidentiality is the default, not a request.',
  },
  {
    title: 'Local depth',
    body: 'We work a focused set of communities intimately — pricing, supply and the quiet stories behind each address.',
  },
  {
    title: 'Alignment',
    body: 'We represent one side of every deal: yours. No dual agency, no hidden incentives.',
  },
];

const team = [
  {
    name: 'Layla Al Hashimi',
    role: 'Senior Sales Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Omar Khaled',
    role: 'Leasing Consultant',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Sara Mansour',
    role: 'Investment Partner',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A boutique, by design"
        description="Marasi Estates was founded on a simple idea: that buying, leasing or investing in a Dubai home should feel less like a transaction and more like a trusted, advised relationship."
      />

      {/* Story */}
      <section className="container-x py-12">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=1200&q=80"
              alt="Dubai marina at golden hour"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="leading-relaxed text-sand-100/70">
              For over a decade, our advisors have worked the same Dubai communities —
              long enough to know which towers hold value, which villas trade quietly,
              and how to negotiate when it matters most.
            </p>
            <p className="mt-4 leading-relaxed text-sand-100/70">
              We stay deliberately small. That means senior people on every file, fast
              decisions, and a level of service our clients return to, again and again.
            </p>
            <Link href="/contact" className="btn-ghost mt-8">
              Work with us
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-sand-200/10 bg-ink-800 p-8">
                <h3 className="font-display text-2xl text-sand-50">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-sand-100/60">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="container-x py-12">
        <Reveal>
          <p className="eyebrow">The team</p>
          <h2 className="mt-3 font-display text-4xl text-sand-50">People you’ll know by name</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 100}>
              <div className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-5 font-display text-xl text-sand-50">{m.name}</h3>
                <p className="text-xs uppercase tracking-wider text-gold">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
