import { STUDIO_IMAGES } from '@/src/data/images';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function GumHealthSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface border-y border-border">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[13px] font-medium tracking-[0.04em] text-accent">
            Periodontal Wellness
          </p>
          <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
            Gum Health &amp; Preventive Maintenance
          </h2>
          <p className="text-[16px] leading-[1.7] text-muted">
            Healthy gums and supporting bone anchor every tooth securely. During preventive visits,
            we measure pocket depths gently to monitor for early gingivitis or periodontal changes.
          </p>
          <p className="text-[16px] leading-[1.7] text-muted">
            Addressing bleeding gums early with targeted cleanings and interdental care helps
            protect long-term stability across natural teeth and restorations alike.
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StudioImageFrame image={STUDIO_IMAGES.gumCareBrush} aspectClass="aspect-[4/3]" />
          <StudioImageFrame image={STUDIO_IMAGES.preventiveFlossing} aspectClass="aspect-[4/3]" />
        </div>
      </div>
    </section>
  );
}
