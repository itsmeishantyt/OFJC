type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
};

export function PageHero({ eyebrow, title, description, image }: Props) {
  return (
    <section className="relative overflow-hidden gradient-hero text-primary-foreground">
      {image && (
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
          aria-hidden
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/40" aria-hidden />
      <div className="container-page relative py-20 lg:py-28">
        <div className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</div>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl text-balance reveal">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-primary-foreground/85 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
