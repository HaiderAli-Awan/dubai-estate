'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn, site } from '@/lib/utils';

const links = [
  { href: '/properties', label: 'Properties' },
  { href: '/buy', label: 'Buy' },
  { href: '/rent', label: 'Rent' },
  { href: '/partnership', label: 'Partnership' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on route change.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || open
          ? 'bg-ink/90 backdrop-blur-md border-b border-sand-200/10'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <nav className="container-x flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-tight text-sand-50">
            Marasi
          </span>
          <span className="text-[0.6rem] uppercase tracking-widest text-gold">
            Estates
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    'relative text-sm tracking-wide transition-colors',
                    active ? 'text-gold' : 'text-sand-100/80 hover:text-sand-50',
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300',
                      active ? 'w-full' : 'w-0',
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="btn-primary">
            {site.phone}
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={cn(
              'h-px w-6 bg-sand-50 transition-all duration-300',
              open && 'translate-y-[7px] rotate-45',
            )}
          />
          <span
            className={cn('h-px w-6 bg-sand-50 transition-all', open && 'opacity-0')}
          />
          <span
            className={cn(
              'h-px w-6 bg-sand-50 transition-all duration-300',
              open && '-translate-y-[7px] -rotate-45',
            )}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          'overflow-hidden border-t border-sand-200/10 bg-ink/95 backdrop-blur-md transition-[max-height] duration-500 lg:hidden',
          open ? 'max-h-[28rem]' : 'max-h-0 border-transparent',
        )}
      >
        <ul className="container-x flex flex-col gap-1 py-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  'block rounded-lg px-3 py-3 text-lg transition-colors',
                  pathname === l.href
                    ? 'text-gold'
                    : 'text-sand-100/90 hover:bg-ink-700',
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="mt-4">
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="btn-primary w-full"
            >
              Call {site.phone}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
