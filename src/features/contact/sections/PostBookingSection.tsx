import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { POST_BOOKING_STEPS } from '../contact.constants';

export function PostBookingSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface-sage border-b border-border-sage">
      <div className="container-studio">
        <SectionHeading
          kicker="Appointment Workflow"
          title="What Happens After You Submit a Request?"
          description="Every inquiry is reviewed personally by our coordination desk to pair you with the appropriate clinician and time window."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POST_BOOKING_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-[var(--radius-md)] bg-surface-elevated border border-border-sage p-6"
            >
              <span className="text-[13px] font-medium text-accent-warm tabular-nums">
                Step {item.step}
              </span>
              <h3 className="font-display text-[19px] font-medium text-foreground mt-2">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
