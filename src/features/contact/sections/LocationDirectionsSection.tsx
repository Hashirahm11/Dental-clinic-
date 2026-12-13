import { CLINIC_CONFIG } from '@/src/data/clinic';
import { STUDIO_IMAGES } from '@/src/data/images';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function LocationDirectionsSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface-elevated border-y border-border">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-[13px] font-medium tracking-[0.04em] text-accent">
            Location &amp; Arrival
          </p>
          <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
            Finding Our Dental Studio
          </h2>
          <p className="text-[16px] leading-[1.7] text-muted">
            {CLINIC_CONFIG.contact.directionsNote}
          </p>
          <div className="rounded-[var(--radius-md)] bg-surface border border-border p-5 space-y-2 text-[14.5px]">
            <p className="font-medium text-foreground">
              {CLINIC_CONFIG.contact.addressLine1} · {CLINIC_CONFIG.contact.addressLine2}
            </p>
            <p className="text-muted">
              Map integration slot: Insert your clinic’s verified map embed or coordinates once a
              physical clinic address is configured.
            </p>
          </div>
        </div>
        <div className="lg:col-span-6">
          <StudioImageFrame image={STUDIO_IMAGES.receptionLounge} aspectClass="aspect-[16/10]" />
        </div>
      </div>
    </section>
  );
}
