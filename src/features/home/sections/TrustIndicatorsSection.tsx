import { CLINIC_CONFIG } from '@/src/data/clinic';
import { cn } from '@/src/shared/lib/cn';

export function TrustIndicatorsSection() {
  return (
    <section aria-label="Clinic standards" className="bg-surface-elevated border-y border-border">
      <div className="container-studio py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-border">
          {CLINIC_CONFIG.trustIndicators.map((item, idx) => (
            <div
              key={item.label}
              className={cn(idx > 0 && 'lg:pl-8', idx < CLINIC_CONFIG.trustIndicators.length - 1 && 'lg:pr-8')}
            >
              <p className="font-display text-[19px] font-medium text-foreground">{item.label}</p>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
