import Link from 'next/link';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
}

export default function PageHero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white">
      <div className="container-custom py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          {subtitle && (
            <p className="label-text text-accent-light mb-3">
              {subtitle}
            </p>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              {primaryCta && (
                <Link href={primaryCta.href} className="btn-secondary text-center">
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className="btn-outline text-center">
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
