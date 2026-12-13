import { STUDIO_IMAGES } from '@/src/data/images';
import { Button } from '@/src/shared/ui/Button';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function FamilyDentistrySection() {
  return (
    <section id="family" className="py-16 lg:py-24 bg-surface-elevated">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StudioImageFrame image={STUDIO_IMAGES.pediatricVisit} aspectClass="aspect-[4/3]" />
          <StudioImageFrame image={STUDIO_IMAGES.patientSmileGroup} aspectClass="aspect-[4/3]" />
        </div>
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[13px] font-medium tracking-[0.04em] text-accent">
            All Ages Welcome
          </p>
          <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
            Children’s &amp; Family Dentistry
          </h2>
          <p className="text-[16px] leading-[1.7] text-muted">
            Positive early dental experiences shape lifelong oral hygiene habits. We introduce young
            patients to the chair and instruments calmly, explaining each step in friendly,
            reassuring language.
          </p>
          <p className="text-[16px] leading-[1.7] text-muted">
            As permanent molars arrive, preventive sealants, fluoride guidance, and growth
            monitoring help families stay ahead of cavities comfortably.
          </p>
          <Button to="/patient-resources" variant="outline">
            Prepare for Your Visit
          </Button>
        </div>
      </div>
    </section>
  );
}
