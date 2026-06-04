import Image from 'next/image';
import Link from 'next/link';
import type { Property } from '@/lib/types';
import { compactPrice, purposeLabel, typeLabel } from '@/lib/utils';

function Spec({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col">
      <span className="font-display text-base text-sand-50">{value}</span>
      <span className="text-[0.65rem] uppercase tracking-wider text-sand-100/40">
        {label}
      </span>
    </div>
  );
}

export default function PropertyCard({
  property,
  priority = false,
}: {
  property: Property;
  priority?: boolean;
}) {
  const isInvest = property.purpose === 'partnership';
  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand-200/10 bg-ink-800 transition-all duration-500 hover:border-gold/40 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-gold px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink">
            {purposeLabel[property.purpose]}
          </span>
          <span className="rounded-full bg-ink/70 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-sand-100 backdrop-blur-sm">
            {typeLabel[property.type]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{property.location}</p>
        <h3 className="mt-2 font-display text-xl leading-snug text-sand-50">
          {property.title}
        </h3>
        <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-sand-100/60">
          {property.excerpt}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-sand-200/10 pt-5">
          {isInvest ? (
            <Spec label="Floor area" value={`${property.area.toLocaleString()} ft²`} />
          ) : (
            <div className="flex gap-6">
              <Spec label="Beds" value={property.bedrooms} />
              <Spec label="Baths" value={property.bathrooms} />
              <Spec label="ft²" value={property.area.toLocaleString()} />
            </div>
          )}
          <div className="text-right">
            <span className="font-display text-lg text-gold">
              {compactPrice(property.price)}
            </span>
            {property.priceUnit && (
              <span className="block text-[0.65rem] text-sand-100/40">
                {property.priceUnit}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
