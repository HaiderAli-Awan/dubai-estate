import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-5xl text-sand-50 sm:text-6xl">
        This address doesn’t exist.
      </h1>
      <p className="mt-5 max-w-md text-sand-100/60">
        The page you were looking for may have been moved or sold. Let’s get you
        back to the listings.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-primary">Back home</Link>
        <Link href="/properties" className="btn-ghost">Browse properties</Link>
      </div>
    </section>
  );
}
