import type { Property, Purpose, PropertyType } from '@/lib/types';

export const site = {
  name: 'Marasi Estates',
  tagline: 'Dubai Property. Curated.',
  description:
    'Marasi Estates is a Dubai real estate boutique offering homes, villas and apartments for sale, rent and co-investment partnership across the city’s most sought-after communities.',
  phone: '+971 4 555 0100',
  email: 'hello@marasi-estates.ae',
  address: 'Marasi Drive, Business Bay, Dubai, UAE',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://marasi-estates.vercel.app',
} as const;

const aed = new Intl.NumberFormat('en-AE', {
  style: 'currency',
  currency: 'AED',
  maximumFractionDigits: 0,
});

export function formatPrice(p: Property): string {
  const base = aed.format(p.price);
  return p.priceUnit ? `${base} ${p.priceUnit}` : base;
}

export function compactPrice(value: number): string {
  if (value >= 1_000_000) return `AED ${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
  if (value >= 1_000) return `AED ${(value / 1_000).toFixed(0)}K`;
  return aed.format(value);
}

export const purposeLabel: Record<Purpose, string> = {
  sale: 'For Sale',
  rent: 'For Rent',
  partnership: 'Partnership',
};

export const typeLabel: Record<PropertyType, string> = {
  home: 'Home',
  villa: 'Villa',
  apartment: 'Apartment',
};

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
