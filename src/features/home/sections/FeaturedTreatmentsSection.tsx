import { FEATURED_TREATMENTS } from '@/src/data/services';
import { Button } from '@/src/shared/ui/Button';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { ServiceCard } from '@/src/shared/ui/ServiceCard';

export function FeaturedTreatmentsSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container-studio">
        <SectionHeading
          kicker="Comprehensive Care"
          title="Featured Dental Treatments"
          description="From preventive cleanings to dental implants and clear aligner therapy, each procedure prioritizes comfort and tooth preservation."
          action={
            <Button to="/services" variant="outline">
              All Services
            </Button>
          }
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_TREATMENTS.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
