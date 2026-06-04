import { Suspense } from 'react';
import type { Metadata } from 'next';
import { cms } from '@/lib/cms';
import type { PropertyType } from '@/lib/types';
import PageHeader from '@/components/PageHeader';
import PropertyFilters from '@/components/PropertyFilters';
import PropertyGrid from '@/components/PropertyGrid';

export const metadata: Metadata = {
  title: 'Buy Property in Dubai — Villas, Apartments & Homes for Sale',
  description:
    'Freehold villas, apartments and homes for sale across Dubai’s most desirable communities, with full conveyancing support.',
  alternates: { canonical: '/buy' },
};

const TYPES: PropertyType[] = ['home', 'villa', 'apartment'];

export default async function BuyPage({
  searchParams,
}: {
  searchParams: { type?: string; search?: string };
}) {
  const type = TYPES.includes(searchParams.type as PropertyType)
    ? (searchParams.type as PropertyType)
    : undefined;

  const properties = await cms.getProperties({
    purpose: 'sale',
    type,
    search: searchParams.search,
  });

  return (
    <>
      <PageHeader
        eyebrow="For Sale"
        title="Own a freehold home in Dubai"
        description="From frond-tip villas on Palm Jumeirah to high-floor residences in Downtown — every sale handled end to end, including legal and mortgage support."
      />
      <section className="container-x pb-24">
        <Suspense fallback={<div className="h-32" />}>
          <PropertyFilters lockPurpose />
        </Suspense>
        <div className="mt-6 text-sm text-sand-100/50">
          {properties.length} {properties.length === 1 ? 'home' : 'homes'} for sale
        </div>
        <div className="mt-8">
          <PropertyGrid properties={properties} priorityCount={3} />
        </div>
      </section>
    </>
  );
}
