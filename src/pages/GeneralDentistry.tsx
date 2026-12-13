import { STUDIO_IMAGES } from '@/src/data/images';
import { GENERAL_FAQS } from '@/src/data/services';
import { FamilyDentistrySection } from '@/src/features/services/sections/FamilyDentistrySection';
import { GumHealthSection } from '@/src/features/services/sections/GumHealthSection';
import { TreatmentFaqSection } from '@/src/features/services/sections/TreatmentFaqSection';
import { AppointmentBanner } from '@/src/shared/ui/AppointmentBanner';
import { Button } from '@/src/shared/ui/Button';
import { ImageSection } from '@/src/shared/ui/ImageSection';
import { PageHero } from '@/src/shared/ui/PageHero';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function GeneralDentistry() {
  return (
    <>
      <PageMeta
        title="General & Preventive Dentistry | Aurelia Dental Studio"
        description="Everyday preventive and family dentistry including dental checkups, gentle teeth cleaning, tooth-colored fillings, root canal care, and gum health."
      />

      <PageHero
        layout="split"
        kicker="Everyday & Family Care"
        title="Preventive dentistry built for comfort across every stage of life."
        description="Routine examinations, gentle hygiene cleanings, and conservative restorations help protect natural teeth long term."
        image={STUDIO_IMAGES.heroGeneral}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'General & Preventive Dentistry' },
        ]}
        actions={
          <>
            <Button to="/contact" variant="primary">
              Book Appointment
            </Button>
            <a
              href="#family"
              className="inline-flex items-center px-4 py-2.5 text-[14.5px] font-medium text-accent hover:underline"
            >
              Family Dentistry
            </a>
          </>
        }
      />

      <ImageSection
        surface="ivory"
        imageSide="left"
        kicker="Preventive Foundations"
        title="Routine Dental Examinations"
        paragraphs={[
          'Regular checkups allow your dentist to identify early demineralization, hairline enamel cracks, or gum inflammation before they cause discomfort.',
          'Each examination includes a tooth-by-tooth check, existing filling evaluation, bite assessment, soft-tissue screening, and digital X-rays at appropriate intervals.',
        ]}
        image={STUDIO_IMAGES.digitalCharting}
      />

      <ImageSection
        surface="white"
        imageSide="right"
        kicker="Oral Hygiene"
        title="Professional Teeth Cleaning"
        paragraphs={[
          'Even thorough daily brushing and flossing leave behind microscopic biofilm in tight contours that gradually hardens into tartar.',
          'Our hygienists use gentle ultrasonic scaling and fine polishing instruments to remove buildup comfortably and share practical home-care adjustments.',
        ]}
        image={STUDIO_IMAGES.teethCleaningPolisher}
      />

      <ImageSection
        surface="sage"
        imageSide="left"
        kicker="Restoring Strength"
        title="Dental Fillings & Crowns"
        paragraphs={[
          'When a tooth develops decay or minor structural wear, conservative tooth-colored composite fillings restore strength while blending naturally with surrounding enamel.',
          'For teeth with deeper fractures or large worn fillings, custom ceramic inlays, onlays, or full-coverage crowns provide added protection against biting forces.',
        ]}
        image={STUDIO_IMAGES.dentalCrownsLab}
      />

      <ImageSection
        id="root-canal"
        surface="white"
        imageSide="right"
        kicker="Endodontic Care"
        title="Root Canal Treatment"
        paragraphs={[
          'When deep decay or trauma inflames the nerve tissue inside a tooth, root canal therapy clears the irritated canal space, disinfects it thoroughly, and seals it so your natural tooth remains functional.',
          'Using local anesthesia, calm pacing, and high-magnification dental microscopy, modern endodontic care focuses on relieving toothache comfortably.',
        ]}
        image={STUDIO_IMAGES.rootCanalMicroscope}
      />

      <GumHealthSection />
      <FamilyDentistrySection />

      <TreatmentFaqSection
        kicker="General Care FAQs"
        title="Everyday Dental Care Questions"
        description="Helpful answers on checkup timing, root canal comfort, children’s visits, and gum health."
        items={GENERAL_FAQS}
        surface="ivory"
      />

      <AppointmentBanner
        kicker="Routine & Family Appointments"
        title="Keep preventive care straightforward and consistent."
        description="Book a checkup and hygiene visit for yourself or your family through our online appointment request form."
        buttonLabel="Book Appointment"
        image={STUDIO_IMAGES.treatmentSuiteBright}
      />
    </>
  );
}
