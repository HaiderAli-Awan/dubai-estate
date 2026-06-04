import { Suspense } from 'react';
import type { Metadata } from 'next';
import { cms } from '@/lib/cms';
import type { PropertyType } from '@/lib/types';
import PageHeader from '@/components/PageHeader';
import PropertyFilters from '@/components/PropertyFilters';
import PropertyGrid from '@/components/PropertyGrid';

export const metadata: Metadata = {
  title: 'Rent Property in Dubai — Villas & Apartments for Lease',
  description:
    'Furnished and unfurnished villas, apartments and homes for rent across Dubai, from Marina lofts to Emirates Hills mansions.',
  alternates: { canonical: '/rent' },
};

const TYPES: PropertyType[] = ['home', 'villa', 'apartment'];

export default async function RentPage({
  searchParams,
}: {
  searchParams: { type?: string; search?: string };
}) {
  const type = TYPES.includes(searchParams.type as PropertyType)
    ? (searchParams.type as PropertyType)
    : undefined;

  const properties = await cms.getProperties({
    purpose: 'rent',
    type,
    search: searchParams.search,
  });

  return (
    <>
      <PageHeader
        eyebrow="For Rent"
        title="Lease your next home in Dubai"
        description="Annual leases across the city, furnished or unfurnished. We manage viewings, negotiation, Ejari registration and handover."
      />
      <section className="container-x pb-24">
        <Suspense fallback={<div className="h-32" />}>
          <PropertyFilters lockPurpose />
        </Suspense>
        <div className="mt-6 text-sm text-sand-100/50">
          {properties.length} {properties.length === 1 ? 'home' : 'homes'} to rent
        </div>
        <div className="mt-8">
          <PropertyGrid properties={properties} priorityCount={3} />
        </div>
      </section>
    </>
  );
}
