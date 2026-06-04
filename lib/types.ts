// ──────────────────────────────────────────────────────────────
// Domain types — the single source of truth for the data shape.
// Any CMS adapter (local, Sanity, Contentful, Strapi) MUST return
// objects matching these types. This is what makes migration safe:
// pages depend on these types, never on a storage implementation.
// ──────────────────────────────────────────────────────────────

export type Purpose = 'sale' | 'rent' | 'partnership';
export type PropertyType = 'home' | 'villa' | 'apartment';

export interface Property {
  /** URL-safe unique identifier used in /properties/[slug]. */
  slug: string;
  title: string;
  /** Free-text neighbourhood / community, e.g. "Palm Jumeirah". */
  location: string;
  city: string;
  purpose: Purpose;
  type: PropertyType;
  /** Price in AED. For rent this is the yearly figure. */
  price: number;
  /** Display cadence for the price, e.g. "/ year" for rentals. */
  priceUnit?: string;
  bedrooms: number;
  bathrooms: number;
  /** Built-up area in square feet. */
  area: number;
  /** Short marketing summary (1–2 sentences). */
  excerpt: string;
  /** Long description paragraphs. */
  description: string[];
  features: string[];
  images: string[];
  /** Surfaces the listing in the homepage "featured" rail. */
  featured?: boolean;
  /** ISO date the listing was published — used for sorting. */
  publishedAt: string;
  agent: Agent;
}

export interface Agent {
  name: string;
  title: string;
  phone: string;
  email: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface PropertyQuery {
  purpose?: Purpose;
  type?: PropertyType;
  /** Case-insensitive match against title / location. */
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}
