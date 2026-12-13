import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { ORTHO_JOURNEY } from '../services.constants';

export function OrthoJourneySection() {
  return (
    <section className="py-16 lg:py-24 bg-surface border-y border-border">
      <div className="container-studio">
        <SectionHeading
          kicker="What to Expect"
          title="Your Orthodontic Journey"
          description="A transparent sequence from diagnostic imaging through long-term retention."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ORTHO_JOURNEY.map((stage) => (
            <div
              key={stage.step}
              className="rounded-[var(--radius-md)] bg-surface-elevated border border-border p-6"
            >
              <span className="text-[13px] font-medium text-accent-warm tabular-nums">
                Phase {stage.step}
              </span>
              <h3 className="font-display text-[20px] font-medium text-foreground mt-2">
                {stage.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-muted">{stage.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
