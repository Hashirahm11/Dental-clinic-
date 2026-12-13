import { CLINIC_CONFIG } from '@/src/data/clinic';
import { STUDIO_IMAGES } from '@/src/data/images';
import { Reveal } from '@/src/shared/motion/Reveal';
import { Button } from '@/src/shared/ui/Button';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function HomeHeroSection() {
  return (
    <section className="bg-surface pt-8 pb-12 lg:pt-12 lg:pb-16">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-8">
          <p className="text-[13px] font-medium tracking-[0.04em] text-accent mb-3.5">
            Preventive · Restorative · Aesthetic Dentistry
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.65rem)] leading-[1.09] tracking-[-0.025em] font-medium text-foreground">
            Calm, attentive dental care for confident, healthy smiles.
          </h1>
          <p className="mt-5 text-[16.5px] leading-[1.68] text-muted max-w-xl">
            At {CLINIC_CONFIG.brandName}, every appointment starts with an unhurried
            conversation, clear digital diagnostics, and a plan built around long-term comfort.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Book Appointment
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              Explore Services
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1.5 text-[13px] text-muted">
            <span className="whitespace-nowrap">New patients welcome</span>
            <span aria-hidden="true" className="hidden sm:inline text-accent-warm">
              ·
            </span>
            <span className="whitespace-nowrap">Digital diagnostics &amp; gentle hygiene</span>
            <span aria-hidden="true" className="hidden sm:inline text-accent-warm">
              ·
            </span>
            <a
              href={CLINIC_CONFIG.contact.phoneHref}
              className="text-accent font-medium hover:underline tabular-nums whitespace-nowrap"
            >
              {CLINIC_CONFIG.contact.phoneDisplay}
            </a>
          </div>
        </div>

        <Reveal className="lg:col-span-6 min-w-0">
          <StudioImageFrame
            image={STUDIO_IMAGES.heroHome}
            priority
            aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
            className="lg:min-h-[520px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
