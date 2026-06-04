'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import type { Purpose, PropertyType } from '@/lib/types';

const purposes: { value: Purpose | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'sale', label: 'Buy' },
  { value: 'rent', label: 'Rent' },
  { value: 'partnership', label: 'Partnership' },
];

const types: { value: PropertyType | 'all'; label: string }[] = [
  { value: 'all', label: 'All types' },
  { value: 'villa', label: 'Villas' },
  { value: 'apartment', label: 'Apartments' },
  { value: 'home', label: 'Homes' },
];

export default function PropertyFilters({ lockPurpose = false }: { lockPurpose?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(params.get('search') ?? '');

  const currentPurpose = params.get('purpose') ?? 'all';
  const currentType = params.get('type') ?? 'all';

  const push = useCallback(
    (next: URLSearchParams) => {
      startTransition(() => {
        const qs = next.toString();
        router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [router, pathname],
  );

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === 'all' || value === '') next.delete(key);
    else next.set(key, value);
    push(next);
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setParam('search', search.trim());
  };

  return (
    <div
      className={cn(
        'rounded-2xl border border-sand-200/10 bg-ink-800/60 p-5 backdrop-blur-sm transition-opacity',
        isPending && 'opacity-60',
      )}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        {!lockPurpose && (
          <div>
            <label className="eyebrow mb-2 block">Purpose</label>
            <div className="flex flex-wrap gap-2">
              {purposes.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setParam('purpose', p.value)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm transition-all',
                    currentPurpose === p.value
                      ? 'bg-gold text-ink'
                      : 'border border-sand-200/20 text-sand-100/70 hover:border-gold/50 hover:text-sand-50',
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="eyebrow mb-2 block">Type</label>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setParam('type', t.value)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm transition-all',
                  currentType === t.value
                    ? 'bg-gold text-ink'
                    : 'border border-sand-200/20 text-sand-100/70 hover:border-gold/50 hover:text-sand-50',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={onSearch} className="lg:w-72">
          <label htmlFor="search" className="eyebrow mb-2 block">
            Search location
          </label>
          <div className="flex overflow-hidden rounded-full border border-sand-200/20 focus-within:border-gold/60">
            <input
              id="search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g. Palm Jumeirah"
              className="w-full bg-transparent px-4 py-2.5 text-sm text-sand-50 placeholder:text-sand-100/30 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-gold px-5 text-sm font-medium text-ink transition-colors hover:bg-gold-light"
              aria-label="Search"
            >
              →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
