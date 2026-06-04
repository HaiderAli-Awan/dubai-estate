import 'server-only';
import type { Property, PropertyQuery, Testimonial } from '@/lib/types';
import * as local from '@/content/properties';

// ──────────────────────────────────────────────────────────────
// CMS adapter layer.
//
// Every page/route fetches content THROUGH this module and never
// touches /content directly. To migrate to a headless CMS you only
// implement a new adapter object (same shape as `localAdapter`) and
// switch on CMS_SOURCE below. Nothing else in the codebase changes.
//
// All functions are async on purpose — even the local adapter — so a
// remote CMS that returns Promises is a drop-in replacement.
// ──────────────────────────────────────────────────────────────

export interface CmsAdapter {
  getProperties(query?: PropertyQuery): Promise<Property[]>;
  getPropertyBySlug(slug: string): Promise<Property | null>;
  getFeatured(limit?: number): Promise<Property[]>;
  getAllSlugs(): Promise<string[]>;
  getTestimonials(): Promise<Testimonial[]>;
}

function applyQuery(items: Property[], query?: PropertyQuery): Property[] {
  let result = items;
  if (query?.purpose) result = result.filter((p) => p.purpose === query.purpose);
  if (query?.type) result = result.filter((p) => p.type === query.type);
  if (typeof query?.minPrice === 'number')
    result = result.filter((p) => p.price >= query.minPrice!);
  if (typeof query?.maxPrice === 'number')
    result = result.filter((p) => p.price <= query.maxPrice!);
  if (query?.search) {
    const q = query.search.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q),
    );
  }
  // Newest first.
  return [...result].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );
}

const localAdapter: CmsAdapter = {
  async getProperties(query) {
    return applyQuery(local.properties, query);
  },
  async getPropertyBySlug(slug) {
    return local.properties.find((p) => p.slug === slug) ?? null;
  },
  async getFeatured(limit = 4) {
    return local.properties.filter((p) => p.featured).slice(0, limit);
  },
  async getAllSlugs() {
    return local.properties.map((p) => p.slug);
  },
  async getTestimonials() {
    return local.testimonials;
  },
};

// ── Future adapters (stubs) ───────────────────────────────────
// Implement these against your CMS, then set CMS_SOURCE accordingly.
//
// const sanityAdapter: CmsAdapter = {
//   async getProperties(query) {
//     const data = await sanityClient.fetch(`*[_type == "property"]{...}`);
//     return applyQuery(data, query);
//   },
//   ...
// };

function selectAdapter(): CmsAdapter {
  switch (process.env.CMS_SOURCE) {
    // case 'sanity':     return sanityAdapter;
    // case 'contentful': return contentfulAdapter;
    case 'local':
    default:
      return localAdapter;
  }
}

export const cms: CmsAdapter = selectAdapter();
