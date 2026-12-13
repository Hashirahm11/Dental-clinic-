import { STUDIO_IMAGES } from '@/src/data/images';
import { ClinicEnvironmentSection } from '@/src/features/about/sections/ClinicEnvironmentSection';
import { MissionValuesSection } from '@/src/features/about/sections/MissionValuesSection';
import { TeamDirectorySection } from '@/src/features/about/sections/TeamDirectorySection';
import { AppointmentBanner } from '@/src/shared/ui/AppointmentBanner';
import { Button } from '@/src/shared/ui/Button';
import { ImageSection } from '@/src/shared/ui/ImageSection';
import { PageHero } from '@/src/shared/ui/PageHero';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us | Aurelia Dental Studio"
        description="Learn about Aurelia Dental Studio’s patient-centered philosophy, dental professionals, calm architectural environment, and modern clinical technology."
      />

      <PageHero
        layout="framed-band"
        kicker="About Aurelia Dental Studio"
        title="A dental practice designed around calm clarity and lasting oral health."
        description="We combine conservative preventive dentistry, modern digital diagnostics, and a serene studio environment so patients feel genuinely heard."
        image={STUDIO_IMAGES.heroAbout}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        actions={
          <>
            <Button to="/contact" variant="primary">
              Book Appointment
            </Button>
            <Button to="/services" variant="secondary">
              Explore Services
            </Button>
          </>
        }
      />

      <ImageSection
        surface="white"
        imageSide="left"
        kicker="Our Story"
        title="Built to replace clinical haste with unhurried personal care."
        paragraphs={[
          'Many people delay routine dental appointments simply because clinical environments feel rushed and overwhelming. Aurelia Dental Studio was conceived as a quieter alternative where architectural warmth, generous appointment windows, and plain-language explanations work side by side.',
          'Rather than recommending standardized packages, our clinicians take time to understand your comfort history, daily habits, and long-term priorities.',
        ]}
        image={STUDIO_IMAGES.patientVisitChair}
      />

      <MissionValuesSection />
      <TeamDirectorySection />
      <ClinicEnvironmentSection />

      <ImageSection
        surface="white"
        imageSide="right"
        kicker="Modern Diagnostics"
        title="How modern equipment supports gentle, accurate care."
        paragraphs={[
          'Modern imaging exists to remove guesswork during examinations and make treatment options easier to see and understand.',
          'Using low-dose digital X-rays, 3D Cone-Beam CT views when indicated, and chairside visual monitors, our dentists review findings alongside you so decisions stay clear.',
        ]}
        bullets={[
          'Low-dose digital radiography with immediate chairside display',
          '3D Cone-Beam CT evaluation for implant and third-molar planning',
          'Optical magnification for conservative restorative and endodontic work',
        ]}
        image={STUDIO_IMAGES.cbctScanner}
      />

      <ImageSection
        surface="ivory"
        imageSide="left"
        kicker="Patient Commitment"
        title="Care that moves at your pace, every step of the way."
        paragraphs={[
          'Whether visiting for a routine cleaning or returning after years away from dental care, our commitment remains constant: zero judgment, clear explanations, and attentive follow-up.',
          'Before any procedure begins, we confirm your comfort preferences, discuss timing openly, and provide written care instructions.',
        ]}
        image={STUDIO_IMAGES.patientSmileWarm}
        action={
          <Button to="/patient-resources" variant="outline">
            Patient Resources
          </Button>
        }
      />

      <AppointmentBanner
        kicker="Visit Our Studio"
        title="Meet our team in person for an unhurried consultation."
        description="Let us know how we can make your first visit comfortable. Reach out online or contact our front desk directly."
        image={STUDIO_IMAGES.heroContact}
      />
    </>
  );
}
