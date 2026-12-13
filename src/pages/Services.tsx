import { STUDIO_IMAGES } from '@/src/data/images';
import { SERVICE_DIRECTORY_CATEGORIES, SERVICES_FAQS } from '@/src/data/services';
import { ServiceDirectoryCategorySection } from '@/src/features/services/sections/ServiceDirectoryCategorySection';
import { ServiceJumpBar } from '@/src/features/services/sections/ServiceJumpBar';
import { TreatmentApproachSection } from '@/src/features/services/sections/TreatmentApproachSection';
import { TreatmentFaqSection } from '@/src/features/services/sections/TreatmentFaqSection';
import { AppointmentBanner } from '@/src/shared/ui/AppointmentBanner';
import { Button } from '@/src/shared/ui/Button';
import { PageHero } from '@/src/shared/ui/PageHero';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function Services() {
  return (
    <>
      <PageMeta
        title="Dental Services | Aurelia Dental Studio"
        description="Comprehensive dental services including preventive checkups, cosmetic dentistry, dental implants, orthodontics, crowns, and family care."
      />

      <PageHero
        layout="asymmetric-left"
        kicker="Treatment Directory"
        title="Comprehensive dentistry under one calm, coordinated roof."
        description="Explore preventive, cosmetic, restorative, orthodontic, and specialized care tailored around thorough diagnosis."
        image={STUDIO_IMAGES.heroServices}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        actions={
          <>
            <Button to="/contact" variant="primary">
              Book Appointment
            </Button>
            <a
              href="#general"
              className="inline-flex items-center px-4 py-2.5 text-[14.5px] font-medium text-accent hover:underline"
            >
              Browse Categories
            </a>
          </>
        }
      />

      <ServiceJumpBar />

      {SERVICE_DIRECTORY_CATEGORIES.map((category, index) => (
        <ServiceDirectoryCategorySection
          key={category.id}
          category={category}
          index={index}
        />
      ))}

      <TreatmentApproachSection />

      <TreatmentFaqSection
        kicker="Questions & Answers"
        title="Common Questions About Our Services"
        description="Answers to frequent questions about consultations, treatment planning, and scheduling across departments."
        items={SERVICES_FAQS}
        surface="ivory"
      />

      <AppointmentBanner
        kicker="Ready When You Are"
        title="Schedule a personalized treatment consultation."
        description="Not sure which treatment fits best? Book an initial consultation and our clinicians will walk through every option clearly."
        image={STUDIO_IMAGES.operatoryLight}
      />
    </>
  );
}
