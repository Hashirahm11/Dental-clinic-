import { CLINIC_CONFIG } from '@/src/data/clinic';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';

export function MissionValuesSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface border-y border-border">
      <div className="container-studio">
        <SectionHeading
          kicker="Mission & Values"
          title="Principles That Guide Every Appointment"
          description="Consistent care comes from clear standards shared across our dentists, hygienists, and patient coordinators."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLINIC_CONFIG.values.map((val) => (
            <article
              key={val.id}
              className="rounded-[var(--radius-md)] bg-surface-elevated border border-border p-7 flex flex-col"
            >
              <span className="text-[13px] font-medium text-accent-warm tabular-nums">
                {val.number}
              </span>
              <h3 className="font-display text-[21px] font-medium text-foreground mt-2">
                {val.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted">{val.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
