import type { Property } from '@/lib/types';
import PropertyCard from '@/components/PropertyCard';
import Reveal from '@/components/Reveal';

export default function PropertyGrid({
  properties,
  priorityCount = 0,
}: {
  properties: Property[];
  priorityCount?: number;
}) {
  if (properties.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-sand-200/15 py-24 text-center">
        <p className="font-display text-2xl text-sand-50">No properties found</p>
        <p className="mt-2 text-sm text-sand-100/50">
          Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((p, i) => (
        <Reveal key={p.slug} delay={Math.min(i, 5) * 80}>
          <PropertyCard property={p} priority={i < priorityCount} />
        </Reveal>
      ))}
    </div>
  );
}
