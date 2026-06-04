import Link from 'next/link';
import { site } from '@/lib/utils';

const cols = [
  {
    title: 'Explore',
    links: [
      { href: '/properties', label: 'All Properties' },
      { href: '/buy', label: 'Buy' },
      { href: '/rent', label: 'Rent' },
      { href: '/partnership', label: 'Partnership' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/contact', label: 'Contact' },
      { href: '/properties?purpose=sale', label: 'New Listings' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-sand-200/10 bg-ink-800">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-2xl text-sand-50">Marasi</span>
            <span className="text-[0.6rem] uppercase tracking-widest text-gold">
              Estates
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand-100/60">
            {site.description}
          </p>
        </div>

        {cols.map((col) => (
          <div key={col.title}>
            <h4 className="eyebrow mb-5">{col.title}</h4>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-sand-100/70 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="eyebrow mb-5">Get in touch</h4>
          <ul className="space-y-3 text-sm text-sand-100/70">
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-gold">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold">
                {site.email}
              </a>
            </li>
            <li className="leading-relaxed text-sand-100/50">{site.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sand-200/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-sand-100/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>RERA ORN 00000 · Dubai, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  );
}
