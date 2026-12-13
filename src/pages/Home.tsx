import { STUDIO_IMAGES } from '@/src/data/images';
import { DentalTeamSection } from '@/src/features/home/sections/DentalTeamSection';
import { FeaturedTreatmentsSection } from '@/src/features/home/sections/FeaturedTreatmentsSection';
import { HomeHeroSection } from '@/src/features/home/sections/HomeHeroSection';
import { PatientExperienceSection } from '@/src/features/home/sections/PatientExperienceSection';
import { ClinicalTechnologySection } from '@/src/features/home/sections/ClinicalTechnologySection';
import { TrustIndicatorsSection } from '@/src/features/home/sections/TrustIndicatorsSection';
import { WhyChooseSection } from '@/src/features/home/sections/WhyChooseSection';
import { AppointmentBanner } from '@/src/shared/ui/AppointmentBanner';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function Home() {
  return (
    <>
      <PageMeta
        title="Aurelia Dental Studio | Modern Preventive, Cosmetic & Implant Dentistry"
        description="Calm, patient-centered dental care at Aurelia Dental Studio. Explore preventive checkups, dental implants, cosmetic dentistry, and orthodontics."
      />
      <HomeHeroSection />
      <TrustIndicatorsSection />
      <FeaturedTreatmentsSection />
      <DentalTeamSection />
      <WhyChooseSection />
      <ClinicalTechnologySection />
      <PatientExperienceSection />
      <AppointmentBanner
        kicker="Schedule Your Visit"
        title="Ready for a calm, thoughtful dental consultation?"
        description="Request an appointment online or reach our patient coordination desk directly by telephone, email, or WhatsApp."
        buttonLabel="Book Appointment"
        image={STUDIO_IMAGES.treatmentSuiteModern}
      />
    </>
  );
}
