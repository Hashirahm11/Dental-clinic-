import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { StudioImage } from '@/src/data/images';
import { StudioImageFrame } from './StudioImageFrame';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface PageHeroProps {
  title: string;
  description: string;
  image: StudioImage;
  breadcrumbs: BreadcrumbItem[];
  kicker?: string;
  layout?: 'split' | 'framed-band' | 'asymmetric-left';
  actions?: ReactNode;
}

export function PageHero({
  title,
  description,
  image,
  breadcrumbs,
  kicker,
  layout = 'split',
  actions,
}: PageHeroProps) {
  const breadcrumbNav = (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-muted">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <li key={crumb.label} className="inline-flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-muted-subtle" aria-hidden="true" />}
              {crumb.to && !isLast ? (
                <Link to={crumb.to} className="hover:text-accent transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className="text-accent font-medium">
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );

  if (layout === 'framed-band') {
    return (
      <section className="pt-10 pb-14 lg:pt-14 lg:pb-20 bg-surface border-b border-border">
        <div className="container-studio space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              {breadcrumbNav}
              {kicker && (
                <p className="text-[13px] font-medium tracking-[0.04em] text-accent mb-2">
                  {kicker}
                </p>
              )}
              <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.12] tracking-[-0.025em] font-medium text-foreground">
                {title}
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[16.5px] leading-[1.65] text-muted">{description}</p>
              {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
            </div>
          </div>
          <StudioImageFrame
            image={image}
            priority
            aspectClass="aspect-[16/9] md:aspect-[21/9]"
          />
        </div>
      </section>
    );
  }

  if (layout === 'asymmetric-left') {
    return (
      <section className="py-12 lg:py-20 bg-surface-sage border-b border-border-sage">
        <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 order-2 lg:order-1 min-w-0">
            <StudioImageFrame
              image={image}
              priority
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
              className="lg:min-h-[300px]"
            />
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center py-2">
            {breadcrumbNav}
            {kicker && (
              <p className="text-[13px] font-medium tracking-[0.04em] text-accent mb-2">
                {kicker}
              </p>
            )}
            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.12] tracking-[-0.025em] font-medium text-foreground">
              {title}
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.68] text-muted max-w-xl">
              {description}
            </p>
            {actions && <div className="mt-7 flex flex-wrap gap-3.5">{actions}</div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-20 bg-surface-elevated border-b border-border">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center py-2">
          {breadcrumbNav}
          {kicker && (
            <p className="text-[13px] font-medium tracking-[0.04em] text-accent mb-2">
              {kicker}
            </p>
          )}
          <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.12] tracking-[-0.025em] font-medium text-foreground">
            {title}
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.68] text-muted max-w-xl">{description}</p>
          {actions && <div className="mt-7 flex flex-wrap gap-3.5">{actions}</div>}
        </div>
        <div className="lg:col-span-6 min-w-0">
          <StudioImageFrame
            image={image}
            priority
            aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
            className="lg:min-h-[300px]"
          />
        </div>
      </div>
    </section>
  );
}
