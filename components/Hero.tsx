import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative grain min-h-[92vh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=80"
          alt="Dubai skyline at dusk"
          fill
          priority
          sizes="100vw"
          className="animate-kenburns object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent" />
      </div>

      <div className="container-x relative flex min-h-[92vh] flex-col justify-center pt-20">
        <p className="eyebrow animate-fade-up opacity-0" style={{ animationDelay: '120ms' }}>
          Dubai · United Arab Emirates
        </p>
        <h1
          className="mt-5 max-w-4xl animate-fade-up text-balance font-display text-5xl font-light leading-[1.05] text-sand-50 opacity-0 sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '240ms' }}
        >
          The city’s finest homes,{' '}
          <span className="italic text-gold">curated</span> for the few.
        </h1>
        <p
          className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-sand-100/70 opacity-0"
          style={{ animationDelay: '360ms' }}
        >
          Villas, apartments and family homes across Dubai — to buy, to rent, or
          to co-invest in. A discreet boutique service from search to keys.
        </p>
        <div
          className="mt-10 flex animate-fade-up flex-wrap gap-4 opacity-0"
          style={{ animationDelay: '480ms' }}
        >
          <Link href="/properties" className="btn-primary">
            Explore properties
          </Link>
          <Link href="/partnership" className="btn-ghost">
            Investment partnerships
          </Link>
        </div>

        <dl
          className="mt-16 flex animate-fade-up flex-wrap gap-x-12 gap-y-6 opacity-0"
          style={{ animationDelay: '600ms' }}
        >
          {[
            ['AED 4.8B+', 'Property transacted'],
            ['12 yrs', 'On the ground in Dubai'],
            ['98%', 'Client retention'],
          ].map(([stat, label]) => (
            <div key={label}>
              <dt className="font-display text-3xl text-sand-50">{stat}</dt>
              <dd className="mt-1 text-xs uppercase tracking-widest text-sand-100/50">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
