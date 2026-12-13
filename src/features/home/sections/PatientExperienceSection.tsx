import { CLINIC_CONFIG } from '@/src/data/clinic';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function PatientExperienceSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container-studio">
        <SectionHeading
          kicker="What to Expect"
          title="Your Experience at Every Visit"
          description="Each visit follows an unhurried, transparent sequence from initial conversation through ongoing follow-up."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLINIC_CONFIG.patientJourney.map((item) => (
            <article
              key={item.step}
              className="rounded-[var(--radius-md)] bg-surface-elevated border border-border overflow-hidden flex flex-col"
            >
              <StudioImageFrame
                image={item.image}
                aspectClass="aspect-[4/3]"
                className="rounded-none border-0 border-b border-border"
              />
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[13px] font-medium text-accent-warm tabular-nums">
                  Step {item.step}
                </p>
                <h3 className="font-display text-[20px] font-medium text-foreground mt-1">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-muted">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
