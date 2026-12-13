import { STUDIO_IMAGES } from '@/src/data/images';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function ClearAlignersSection() {
  return (
    <section id="aligners" className="py-16 lg:py-24 bg-surface-elevated border-y border-border">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[13px] font-medium tracking-[0.04em] text-accent">
            Removable Alignment
          </p>
          <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
            Clear Aligners
          </h2>
          <p className="text-[16px] leading-[1.7] text-muted">
            Clear aligners consist of a custom series of smooth, transparent trays fabricated from
            digital impressions of your teeth. Each stage introduces gentle, calibrated movement.
          </p>
          <p className="text-[16px] leading-[1.7] text-muted">
            Because trays are removed for meals, brushing, and flossing, maintaining your regular
            daily hygiene routine remains straightforward throughout care.
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StudioImageFrame image={STUDIO_IMAGES.clearAligners} aspectClass="aspect-[4/3]" />
          <StudioImageFrame image={STUDIO_IMAGES.alignerModel} aspectClass="aspect-[4/3]" />
        </div>
      </div>
    </section>
  );
}
