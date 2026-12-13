import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { SERVICE_DIRECTORY_CATEGORIES } from '@/src/data/services';
import { cn } from '@/src/shared/lib/cn';
import { Button } from '@/src/shared/ui/Button';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export type ServiceDirectoryCategory = (typeof SERVICE_DIRECTORY_CATEGORIES)[number];

export interface ServiceDirectoryCategorySectionProps {
  category: ServiceDirectoryCategory;
  index: number;
}

export function ServiceDirectoryCategorySection({
  category,
  index,
}: ServiceDirectoryCategorySectionProps) {
  const isEven = index % 2 === 0;
  const surfaceClass = isEven ? 'bg-surface' : 'bg-surface-elevated border-y border-border';

  return (
    <section id={category.id} className={cn('py-16 lg:py-24', surfaceClass)}>
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className={cn('lg:col-span-5 space-y-5', isEven ? 'lg:order-1' : 'lg:order-2')}>
          <p className="text-[13px] font-medium tracking-[0.04em] text-accent-warm tabular-nums">
            {category.number} · {category.subtitle}
          </p>
          <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
            {category.title}
          </h2>
          <p className="text-[16px] leading-[1.7] text-muted">{category.description}</p>
          <StudioImageFrame image={category.image} aspectClass="aspect-[4/3]" className="mt-4" />
          <div className="pt-2">
            <Button to={category.pageLink.to} variant="outline">
              <span>{category.pageLink.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className={cn('lg:col-span-7', isEven ? 'lg:order-2' : 'lg:order-1')}>
          <div className="rounded-[var(--radius-md)] bg-surface-elevated border border-border divide-y divide-border">
            {category.treatments.map((treatment) => (
              <div key={treatment.name} className="p-6 md:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="font-display text-[21px] font-medium text-foreground">
                    {treatment.name}
                  </h3>
                  <Link
                    to={category.pageLink.to}
                    className="text-[13.5px] font-medium text-accent hover:underline whitespace-nowrap"
                  >
                    Learn more
                  </Link>
                </div>
                <p className="mt-2 text-[15px] leading-[1.65] text-muted">{treatment.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
