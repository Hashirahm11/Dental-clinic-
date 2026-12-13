import { STUDIO_IMAGES } from '@/src/data/images';
import { ORTHO_FAQS } from '@/src/data/services';
import { ClearAlignersSection } from '@/src/features/services/sections/ClearAlignersSection';
import { OrthoJourneySection } from '@/src/features/services/sections/OrthoJourneySection';
import { TreatmentFaqSection } from '@/src/features/services/sections/TreatmentFaqSection';
import { AppointmentBanner } from '@/src/shared/ui/AppointmentBanner';
import { Button } from '@/src/shared/ui/Button';
import { ImageSection } from '@/src/shared/ui/ImageSection';
import { PageHero } from '@/src/shared/ui/PageHero';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function Orthodontics() {
  return (
    <>
      <PageMeta
        title="Orthodontics & Clear Aligners | Aurelia Dental Studio"
        description="Clear aligners and traditional braces at Aurelia Dental Studio. Individual orthodontic assessments for teen and adult alignment and bite comfort."
      />

      <PageHero
        layout="asymmetric-left"
        kicker="Orthodontic Care"
        title="Balanced alignment and bite harmony for teens and adults."
        description="Whether you prefer discreet clear aligners or traditional braces, orthodontic care begins with evaluating tooth position and jaw function."
        image={STUDIO_IMAGES.heroOrthodontics}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Orthodontics' },
        ]}
        actions={
          <>
            <Button to="/contact" variant="primary">
              Book Appointment
            </Button>
            <a
              href="#aligners"
              className="inline-flex items-center px-4 py-2.5 text-[14.5px] font-medium text-accent hover:underline"
            >
              Compare Aligners &amp; Braces
            </a>
          </>
        }
      />

      <ImageSection
        surface="white"
        imageSide="right"
        kicker="Function & Aesthetics"
        title="Understanding Orthodontic Treatment"
        paragraphs={[
          'Orthodontic care addresses more than straight front teeth. Crowding, spacing, crossbites, and deep overbites can make daily brushing harder and create uneven chewing pressure on specific enamel surfaces.',
          'By gently guiding teeth into balanced positions over time, orthodontics supports easier hygiene access, more comfortable bite distribution, and natural facial harmony.',
        ]}
        image={STUDIO_IMAGES.patientSmileMan}
      />

      <ImageSection
        surface="ivory"
        imageSide="left"
        kicker="Fixed Orthodontics"
        title="Traditional Dental Braces"
        paragraphs={[
          'Modern fixed braces use compact metal or tooth-colored ceramic brackets paired with gentle archwires to guide complex tooth rotations, root angulations, and bite corrections accurately.',
          'Because brackets remain continuously in place, they do not rely on remembering to reinsert trays after meals, making them suitable for comprehensive alignment needs.',
        ]}
        bullets={[
          'Effective for complex crowding, vertical alignment, and bite correction',
          'Available in low-profile stainless steel or subtle ceramic finishes',
          'Routine adjustment visits scheduled every few weeks',
        ]}
        image={STUDIO_IMAGES.dentalBraces}
      />

      <ClearAlignersSection />

      <ImageSection
        surface="sage"
        imageSide="left"
        kicker="Individual Evaluation"
        title="Initial Consultation & Bite Assessment"
        paragraphs={[
          'Before starting any orthodontic appliance, our clinician checks gum health, existing fillings, jaw joint comfort, and panoramic or 3D radiographs.',
          'Following this assessment, we outline whether clear aligners, fixed brackets, or a phased approach best suits your anatomy and daily routine.',
        ]}
        image={STUDIO_IMAGES.digitalXrayUnit}
      />

      <OrthoJourneySection />

      <TreatmentFaqSection
        kicker="Orthodontic FAQs"
        title="Frequently Asked Orthodontic Questions"
        description="Answers on wear schedules, adult orthodontics, braces versus aligners, and retainers."
        items={ORTHO_FAQS}
        surface="white"
      />

      <AppointmentBanner
        kicker="Alignment Consultation"
        title="Find out which orthodontic option suits your bite."
        description="Book a diagnostic assessment to review clear aligners, braces, and projected timelines openly with our clinician."
        buttonLabel="Book Appointment"
        image={STUDIO_IMAGES.patientBracesTeen}
      />
    </>
  );
}
