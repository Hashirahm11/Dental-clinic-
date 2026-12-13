import { CLINIC_CONFIG } from '@/src/data/clinic';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function TreatmentApproachSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface-sage border-y border-border-sage">
      <div className="container-studio">
        <SectionHeading
          kicker="Clinical Process"
          title="Our Four-Stage Treatment Approach"
          description="Every procedure follows a predictable clinical framework focused on accurate diagnosis, transparent planning, and lasting follow-up."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLINIC_CONFIG.patientJourney.map((stage) => (
            <div
              key={stage.step}
              className="rounded-[var(--radius-md)] bg-surface-elevated border border-border-sage p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-[13px] font-medium text-accent-warm tabular-nums">
                  Stage {stage.step}
                </span>
                <h3 className="font-display text-[20px] font-medium text-foreground mt-2">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-muted">
                  {stage.description}
                </p>
              </div>
              <div className="mt-5">
                <StudioImageFrame image={stage.image} aspectClass="aspect-[16/10]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
