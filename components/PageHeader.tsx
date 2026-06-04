export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="container-x pt-36 pb-10">
      <p className="eyebrow animate-fade-up opacity-0" style={{ animationDelay: '60ms' }}>
        {eyebrow}
      </p>
      <h1
        className="mt-3 max-w-3xl animate-fade-up font-display text-4xl leading-tight text-sand-50 opacity-0 sm:text-5xl"
        style={{ animationDelay: '160ms' }}
      >
        {title}
      </h1>
      {description && (
        <p
          className="mt-5 max-w-2xl animate-fade-up text-lg leading-relaxed text-sand-100/65 opacity-0"
          style={{ animationDelay: '260ms' }}
        >
          {description}
        </p>
      )}
    </header>
  );
}
