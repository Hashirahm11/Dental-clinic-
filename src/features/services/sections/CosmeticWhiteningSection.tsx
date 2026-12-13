import { STUDIO_IMAGES } from '@/src/data/images';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function CosmeticWhiteningSection() {
  return (
    <section id="whitening" className="py-16 lg:py-24 bg-surface border-y border-border">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[13px] font-medium tracking-[0.04em] text-accent">
            Enamel Brightening
          </p>
          <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
            Professional Teeth Whitening
          </h2>
          <p className="text-[16px] leading-[1.7] text-muted">
            Over time, coffee, tea, red wine, and natural aging deepen enamel shade.
            Clinician-supervised whitening uses calibrated peroxide gels and gum protection barriers
            to brighten natural enamel safely while minimizing sensitivity.
          </p>
          <p className="text-[16px] leading-[1.7] text-muted">
            During your shade check, we record your starting enamel tone and explain realistic
            brightening ranges, including how existing crowns or front fillings behave.
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StudioImageFrame image={STUDIO_IMAGES.whiteningSuite} aspectClass="aspect-[4/3]" />
          <StudioImageFrame image={STUDIO_IMAGES.whiteningRoom} aspectClass="aspect-[4/3]" />
        </div>
      </div>
    </section>
  );
}
