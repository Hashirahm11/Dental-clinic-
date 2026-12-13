import { STUDIO_IMAGES } from '@/src/data/images';
import { FIRST_VISIT_STEPS } from '@/src/data/resources';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function FirstVisitSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface-elevated border-b border-border">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <StudioImageFrame image={STUDIO_IMAGES.receptionLounge} aspectClass="aspect-[4/5]" />
        </div>
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-[13px] font-medium tracking-[0.04em] text-accent mb-2">
              New Patients
            </p>
            <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
              What to Expect at Your First Visit
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FIRST_VISIT_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[var(--radius-md)] bg-surface border border-border p-6"
              >
                <span className="text-[13px] font-medium text-accent-warm tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="font-display text-[19px] font-medium text-foreground mt-1.5">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
