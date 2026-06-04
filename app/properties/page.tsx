import { Suspense } from 'react';
import type { Metadata } from 'next';
import { cms } from '@/lib/cms';
import type { Purpose, PropertyType } from '@/lib/types';
import PageHeader from '@/components/PageHeader';
import PropertyFilters from '@/components/PropertyFilters';
import PropertyGrid from '@/components/PropertyGrid';

export const metadata: Metadata = {
  title: 'Properties for Sale, Rent & Partnership in Dubai',
  description:
    'Browse curated villas, apartments and homes across Dubai — available to buy, to rent, or to co-invest in.',
  alternates: { canonical: '/properties' },
};

const PURPOSES: Purpose[] = ['sale', 'rent', 'partnership'];
const TYPES: PropertyType[] = ['home', 'villa', 'apartment'];

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: { purpose?: string; type?: string; search?: string };
}) {
  const purpose = PURPOSES.includes(searchParams.purpose as Purpose)
    ? (searchParams.purpose as Purpose)
    : undefined;
  const type = TYPES.includes(searchParams.type as PropertyType)
    ? (searchParams.type as PropertyType)
    : undefined;

  const properties = await cms.getProperties({
    purpose,
    type,
    search: searchParams.search,
  });

  return (
    <>
      <PageHeader
        eyebrow="Listings"
        title="Find your address in Dubai"
        description="Filter by intent and property type, or search a community by name. Every listing is personally vetted by our advisors."
      />

      <section className="container-x pb-24">
        <Suspense fallback={<div className="h-32" />}>
          <PropertyFilters />
        </Suspense>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-sand-100/50">
            {properties.length} {properties.length === 1 ? 'property' : 'properties'}
          </p>
        </div>

        <div className="mt-8">
          <PropertyGrid properties={properties} priorityCount={3} />
        </div>
      </section>
    </>
  );
}
