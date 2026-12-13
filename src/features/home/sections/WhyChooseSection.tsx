import { Check } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/data/clinic';
import { STUDIO_IMAGES } from '@/src/data/images';
import { Reveal } from '@/src/shared/motion/Reveal';
import { Button } from '@/src/shared/ui/Button';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';
import { CLINIC_REASONS } from '../home.constants';

export function WhyChooseSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface-sage">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
          <div className="col-span-7">
            <StudioImageFrame image={STUDIO_IMAGES.receptionLounge} aspectClass="aspect-[3/4]" />
          </div>
          <div className="col-span-5 space-y-4">
            <StudioImageFrame image={STUDIO_IMAGES.clinicalWorkstation} aspectClass="aspect-[3/4]" />
            <div className="rounded-[var(--radius-md)] bg-surface-elevated border border-border-sage p-4">
              <p className="font-display text-[17px] font-medium text-accent">
                Designed for calm
              </p>
              <p className="text-[13.5px] leading-snug text-muted mt-1">
                Natural light, private rooms, and quiet pacing at every visit.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-[13px] font-medium tracking-[0.04em] text-accent mb-2">
              Why Choose {CLINIC_CONFIG.shortName}
            </p>
            <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
              Dentistry shaped around clarity, hygiene, and patient comfort.
            </h2>
          </div>

          <div className="divide-y divide-border-sage-strong border-y border-border-sage-strong">
            {CLINIC_REASONS.map((reason) => (
              <div key={reason.title} className="py-4 flex items-start gap-3.5">
                <span className="mt-1 w-5 h-5 rounded-full bg-accent text-white inline-flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <div>
                  <h3 className="text-[16px] font-medium text-foreground">{reason.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-[1.6] text-muted">{reason.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <Button to="/about" variant="primary">
            Read Our Philosophy
          </Button>
        </div>
      </div>
    </section>
  );
}
