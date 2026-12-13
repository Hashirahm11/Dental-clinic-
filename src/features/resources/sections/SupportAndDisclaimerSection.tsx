import { Mail, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/data/clinic';
import { EDUCATIONAL_DISCLAIMER } from '@/src/data/resources';
import { Button } from '@/src/shared/ui/Button';

export function SupportAndDisclaimerSection() {
  return (
    <section className="py-12 bg-surface-elevated border-t border-border">
      <div className="container-studio space-y-8">
        <div className="rounded-[var(--radius-md)] bg-surface border border-border p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <h2 className="font-display text-[24px] font-medium text-foreground">
              Need Personal Assistance Before Booking?
            </h2>
            <p className="text-[15.5px] leading-[1.65] text-muted">
              Our front desk team can answer scheduling, accessibility, or visit-preparation
              questions directly.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Button href={CLINIC_CONFIG.contact.phoneHref} variant="secondary">
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">{CLINIC_CONFIG.contact.phoneDisplay}</span>
            </Button>
            <Button href={CLINIC_CONFIG.contact.emailHref} variant="outline">
              <Mail className="w-4 h-4" />
              <span>Email Desk</span>
            </Button>
            <Button
              href={CLINIC_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </Button>
          </div>
        </div>

        <div
          role="note"
          className="rounded-[var(--radius-md)] border border-border bg-surface-subtle px-6 py-4 text-[13.5px] leading-[1.65] text-muted"
        >
          {EDUCATIONAL_DISCLAIMER}
        </div>
      </div>
    </section>
  );
}
