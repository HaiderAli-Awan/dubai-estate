import Link from 'next/link';
import type { Metadata } from 'next';
import { cms } from '@/lib/cms';
import PageHeader from '@/components/PageHeader';
import PropertyGrid from '@/components/PropertyGrid';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Property Investment Partnerships in Dubai',
  description:
    'Co-invest in managed, income-producing Dubai real estate through transparent fractional and development partnership structures.',
  alternates: { canonical: '/partnership' },
};

const steps = [
  {
    title: 'Brief & qualify',
    body: 'We learn your capital horizon, target yield and risk appetite, then share opportunities under NDA.',
  },
  {
    title: 'Structure',
    body: 'Fractional co-ownership or development equity — documented with clear governance and exit terms.',
  },
  {
    title: 'Manage',
    body: 'We operate the asset: leasing, maintenance and reporting, so your involvement stays passive.',
  },
  {
    title: 'Distribute',
    body: 'Audited quarterly distributions, with profit-share crystallised on agreed exit events.',
  },
];

export default async function PartnershipPage() {
  const properties = await cms.getProperties({ purpose: 'partnership' });

  return (
    <>
      <PageHeader
        eyebrow="Partnership"
        title="Co-invest in Dubai real estate, without the operational burden"
        description="For investors who want exposure to Dubai’s property market through professionally managed, transparent structures — not a second job."
      />

      {/* Process */}
      <section className="container-x py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="h-full rounded-2xl border border-sand-200/10 bg-ink-800 p-7">
                <span className="font-display text-5xl text-gold/30">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl text-sand-50">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sand-100/60">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="container-x py-12">
        <Reveal className="grid gap-6 rounded-3xl border border-gold/20 bg-gradient-to-br from-ink-700 to-ink-800 p-10 sm:grid-cols-3">
          {[
            ['8–12%', 'Target net yield range*'],
            ['Quarterly', 'Audited distributions'],
            ['Fully managed', 'Leasing & operations'],
          ].map(([stat, label]) => (
            <div key={label} className="text-center">
              <div className="font-display text-4xl text-gold">{stat}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-sand-100/50">
                {label}
              </div>
            </div>
          ))}
        </Reveal>
        <p className="mt-4 text-center text-xs text-sand-100/30">
          *Indicative only. Past performance is not a guarantee of future returns.
          All partnerships are subject to due diligence and formal agreements.
        </p>
      </section>

      {/* Opportunities */}
      <section className="container-x py-12">
        <Reveal>
          <p className="eyebrow">Live opportunities</p>
          <h2 className="mt-3 font-display text-4xl text-sand-50">
            Current partnership offerings
          </h2>
        </Reveal>
        <div className="mt-10">
          <PropertyGrid properties={properties} priorityCount={2} />
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-16">
        <Reveal className="rounded-3xl border border-sand-200/10 bg-ink-800 px-8 py-16 text-center">
          <h2 className="mx-auto max-w-2xl font-display text-3xl text-sand-50 sm:text-4xl">
            Request the partnership prospectus
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sand-100/60">
            Qualified investors receive a detailed deck with feasibility models,
            governance terms and historical performance.
          </p>
          <Link href="/contact" className="btn-primary mt-8">
            Speak with an investment partner
          </Link>
        </Reveal>
      </section>
    </>
  );
}
