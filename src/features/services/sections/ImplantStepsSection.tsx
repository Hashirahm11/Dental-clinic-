import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { IMPLANT_STEPS } from '../services.constants';

export function ImplantStepsSection() {
  return (
    <section id="process" className="py-16 lg:py-24 bg-surface-sage border-y border-border-sage">
      <div className="container-studio">
        <SectionHeading
          kicker="Step by Step"
          title="The Implant Treatment Process"
          description="Implant care unfolds in deliberate phases so tissue heals comfortably and each restoration fits harmoniously."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {IMPLANT_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-[var(--radius-md)] bg-surface-elevated border border-border-sage p-6 flex flex-col"
            >
              <span className="text-[13px] font-medium text-accent-warm tabular-nums">
                Step {item.step}
              </span>
              <h3 className="font-display text-[19px] font-medium text-foreground mt-2">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
