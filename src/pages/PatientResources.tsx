import { STUDIO_IMAGES } from '@/src/data/images';
import { APPOINTMENT_PREPARATION } from '@/src/data/resources';
import { AftercareSection } from '@/src/features/resources/sections/AftercareSection';
import { FirstVisitSection } from '@/src/features/resources/sections/FirstVisitSection';
import { PaymentInsuranceSection } from '@/src/features/resources/sections/PaymentInsuranceSection';
import { ResourcesFaqSection } from '@/src/features/resources/sections/ResourcesFaqSection';
import { SupportAndDisclaimerSection } from '@/src/features/resources/sections/SupportAndDisclaimerSection';
import { AppointmentBanner } from '@/src/shared/ui/AppointmentBanner';
import { Button } from '@/src/shared/ui/Button';
import { ImageSection } from '@/src/shared/ui/ImageSection';
import { PageHero } from '@/src/shared/ui/PageHero';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function PatientResources() {
  return (
    <>
      <PageMeta
        title="Patient Resources | Aurelia Dental Studio"
        description="First visit guide, appointment preparation checklist, dental aftercare resources, searchable FAQs, and transparent billing guidance."
      />

      <PageHero
        layout="framed-band"
        kicker="Patient Information Hub"
        title="Helpful guidance before, during, and after your visit."
        description="Find clear preparation checklists, post-treatment aftercare notes, and searchable answers to common patient questions."
        image={STUDIO_IMAGES.heroResources}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Patient Resources' }]}
        actions={
          <>
            <Button to="/contact" variant="primary">
              Book Appointment
            </Button>
            <a
              href="#faqs"
              className="inline-flex items-center px-4 py-2.5 text-[14.5px] font-medium text-accent hover:underline"
            >
              Search FAQs
            </a>
          </>
        }
      />

      <FirstVisitSection />

      <ImageSection
        surface="ivory"
        imageSide="right"
        kicker="Before You Arrive"
        title="Preparing for Your Appointment"
        paragraphs={[
          'Sharing a few details ahead of your visit helps our clinical team personalize your examination and avoid unnecessary repeat imaging.',
        ]}
        bullets={APPOINTMENT_PREPARATION}
        image={STUDIO_IMAGES.patientVisitChair}
      />

      <AftercareSection />
      <ResourcesFaqSection />
      <PaymentInsuranceSection />
      <SupportAndDisclaimerSection />

      <AppointmentBanner
        kicker="Book Your Visit"
        title="Ready to schedule your next checkup or consultation?"
        description="Submit a preferred appointment date and time online, and our team will follow up to confirm availability."
        image={STUDIO_IMAGES.treatmentSuiteModern}
      />
    </>
  );
}
