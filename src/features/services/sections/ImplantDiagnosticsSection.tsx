import { STUDIO_IMAGES } from '@/src/data/images';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function ImplantDiagnosticsSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface-elevated">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-[13px] font-medium tracking-[0.04em] text-accent">
            Digital Diagnostics
          </p>
          <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
            3D Imaging &amp; Precision Planning
          </h2>
          <p className="text-[16px] leading-[1.7] text-muted">
            Before any surgical step is scheduled, 3D Cone-Beam CT (CBCT) and panoramic imaging
            map bone height, width, and nerve pathways in clear detail.
          </p>
          <p className="text-[16px] leading-[1.7] text-muted">
            Visualizing anatomy digitally helps our clinicians determine ideal implant angulation
            and communicate expected healing stages openly with you.
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <StudioImageFrame image={STUDIO_IMAGES.cbctScanner} aspectClass="aspect-[4/3]" />
          <StudioImageFrame image={STUDIO_IMAGES.panoramicXray} aspectClass="aspect-[4/3]" />
        </div>
      </div>
    </section>
  );
}
