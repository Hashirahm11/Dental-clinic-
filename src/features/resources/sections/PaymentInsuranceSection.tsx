import { PAYMENT_INSURANCE_INFO } from '@/src/data/resources';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';

export function PaymentInsuranceSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container-studio">
        <SectionHeading
          kicker="Administration & Billing"
          title={PAYMENT_INSURANCE_INFO.heading}
          description={PAYMENT_INSURANCE_INFO.intro}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAYMENT_INSURANCE_INFO.cards.map((card) => (
            <div
              key={card.title}
              className="rounded-[var(--radius-md)] bg-surface-elevated border border-border p-7"
            >
              <h3 className="font-display text-[20px] font-medium text-foreground">{card.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
