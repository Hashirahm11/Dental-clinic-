import { STUDIO_IMAGES } from '@/src/data/images';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function ClinicEnvironmentSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface-sage border-y border-border-sage">
      <div className="container-studio">
        <SectionHeading
          kicker="Studio Architecture"
          title="Inside Our Clinic Environment"
          description="Thoughtful spatial acoustics, natural daylight, and dedicated sterilization and imaging zones create a serene setting from reception to suite."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 space-y-3">
            <StudioImageFrame image={STUDIO_IMAGES.receptionLounge} aspectClass="aspect-[16/10]" />
            <p className="text-[14.5px] text-muted">
              Quiet reception lounge designed with natural stone, muted sage seating, and daylight.
            </p>
          </div>
          <div className="md:col-span-5 space-y-3 min-w-0">
            <StudioImageFrame
              image={STUDIO_IMAGES.treatmentSuiteBright}
              aspectClass="aspect-[4/3] md:aspect-auto md:h-[calc(100%-36px)]"
              className="md:min-h-[240px]"
            />
            <p className="text-[14.5px] text-muted">
              Sunlit treatment suite with garden views and calm clinical organization.
            </p>
          </div>
          <div className="md:col-span-4 space-y-3">
            <StudioImageFrame image={STUDIO_IMAGES.treatmentSuiteModern} aspectClass="aspect-[4/3]" />
            <p className="text-[14.5px] text-muted">
              Consultation and digital imaging review bay.
            </p>
          </div>
          <div className="md:col-span-4 space-y-3">
            <StudioImageFrame image={STUDIO_IMAGES.clinicHallway} aspectClass="aspect-[4/3]" />
            <p className="text-[14.5px] text-muted">
              Contemporary clinical suites structured for privacy and efficiency.
            </p>
          </div>
          <div className="md:col-span-4 space-y-3">
            <StudioImageFrame image={STUDIO_IMAGES.operatoryChair} aspectClass="aspect-[4/3]" />
            <p className="text-[14.5px] text-muted">
              Ergonomic treatment chairs with integrated instrumentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
