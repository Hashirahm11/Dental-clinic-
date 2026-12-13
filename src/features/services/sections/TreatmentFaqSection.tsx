import type { FAQItem } from '@/src/data/services';
import { cn } from '@/src/shared/lib/cn';
import { FAQAccordion } from '@/src/shared/ui/FAQAccordion';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';

export interface TreatmentFaqSectionProps {
  kicker: string;
  title: string;
  description: string;
  items: FAQItem[];
  surface?: 'ivory' | 'white';
  className?: string;
}

export function TreatmentFaqSection({
  kicker,
  title,
  description,
  items,
  surface = 'ivory',
  className,
}: TreatmentFaqSectionProps) {
  const surfaceClass =
    surface === 'white'
      ? 'bg-surface-elevated border-t border-border'
      : 'bg-surface border-t border-border';

  return (
    <section className={cn('py-16 lg:py-24', surfaceClass, className)}>
      <div className="container-narrow">
        <SectionHeading
          align="center"
          kicker={kicker}
          title={title}
          description={description}
          className="mb-10"
        />
        <FAQAccordion items={items} />
      </div>
    </section>
  );
}
