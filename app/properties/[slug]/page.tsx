import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { cms } from '@/lib/cms';
import { formatPrice, purposeLabel, typeLabel, site } from '@/lib/utils';
import Gallery from '@/components/Gallery';
import ContactForm from '@/components/ContactForm';
import PropertyGrid from '@/components/PropertyGrid';

// Pre-render every listing at build time → instant, cacheable pages.
export async function generateStaticParams() {
  const slugs = await cms.getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const property = await cms.getPropertyBySlug(params.slug);
  if (!property) return { title: 'Property not found' };

  const title = `${property.title}, ${property.location}`;
  const description = property.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title,
      description,
      images: [{ url: property.images[0], width: 1600, height: 1200 }],
    },
  };
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-sand-200/10 bg-ink-800 p-5 text-center">
      <div className="font-display text-2xl text-sand-50">{value}</div>
      <div className="mt-1 text-[0.65rem] uppercase tracking-widest text-sand-100/40">
        {label}
      </div>
    </div>
  );
}

export default async function PropertyPage({
  params,
}: {
  params: { slug: string };
}) {
  const property = await cms.getPropertyBySlug(params.slug);
  if (!property) notFound();

  const related = (
    await cms.getProperties({ purpose: property.purpose })
  )
    .filter((p) => p.slug !== property.slug)
    .slice(0, 3);

  const isInvest = property.purpose === 'partnership';

  // Structured data for rich search results.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Residence',
    name: property.title,
    description: property.excerpt,
    image: property.images,
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.location,
      addressRegion: property.city,
      addressCountry: 'AE',
    },
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'AED',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-x pt-32 pb-6">
        <nav className="flex items-center gap-2 text-xs text-sand-100/40">
          <Link href="/properties" className="hover:text-gold">
            Properties
          </Link>
          <span>/</span>
          <span className="text-sand-100/70">{property.title}</span>
        </nav>
      </div>

      <header className="container-x pb-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex gap-2">
              <span className="rounded-full bg-gold px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink">
                {purposeLabel[property.purpose]}
              </span>
              <span className="rounded-full border border-sand-200/20 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-sand-100/70">
                {typeLabel[property.type]}
              </span>
            </div>
            <h1 className="mt-4 font-display text-4xl text-sand-50 sm:text-5xl">
              {property.title}
            </h1>
            <p className="mt-2 text-sand-100/60">
              {property.location}, {property.city}
            </p>
          </div>
          <div className="text-right">
            <div className="font-display text-3xl text-gold">{formatPrice(property)}</div>
          </div>
        </div>
      </header>

      <div className="container-x grid gap-12 pb-24 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <Gallery images={property.images} title={property.title} />

          {!isInvest && (
            <div className="mt-8 grid grid-cols-3 gap-4">
              <Stat label="Bedrooms" value={property.bedrooms} />
              <Stat label="Bathrooms" value={property.bathrooms} />
              <Stat label="Sq. Ft." value={property.area.toLocaleString()} />
            </div>
          )}

          <div className="mt-12">
            <h2 className="font-display text-2xl text-sand-50">About this property</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-sand-100/70">
              {property.description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <h2 className="font-display text-2xl text-sand-50">Features &amp; amenities</h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {property.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sand-100/75">
                  <span className="text-gold">◆</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar: agent + enquiry */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-sand-200/10 bg-ink-800 p-7">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full">
                <Image
                  src={property.agent.image}
                  alt={property.agent.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg text-sand-50">{property.agent.name}</p>
                <p className="text-xs uppercase tracking-wider text-gold">
                  {property.agent.title}
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-2 text-sm">
              <a
                href={`tel:${property.agent.phone.replace(/\s/g, '')}`}
                className="block text-sand-100/70 hover:text-gold"
              >
                {property.agent.phone}
              </a>
              <a
                href={`mailto:${property.agent.email}`}
                className="block text-sand-100/70 hover:text-gold"
              >
                {property.agent.email}
              </a>
            </div>

            <div className="mt-7 border-t border-sand-200/10 pt-7">
              <h3 className="font-display text-lg text-sand-50">Enquire about this home</h3>
              <p className="mt-1 text-sm text-sand-100/50">
                We typically respond within one business day.
              </p>
              <div className="mt-5">
                <ContactForm defaultProperty={`${property.title}, ${property.location}`} />
              </div>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-x pb-24">
          <h2 className="font-display text-3xl text-sand-50">
            More {purposeLabel[property.purpose].toLowerCase()}
          </h2>
          <div className="mt-10">
            <PropertyGrid properties={related} />
          </div>
        </section>
      )}
    </article>
  );
}
