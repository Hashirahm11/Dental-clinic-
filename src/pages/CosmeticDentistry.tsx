import { STUDIO_IMAGES } from '@/src/data/images';
import { COSMETIC_FAQS } from '@/src/data/services';
import { CosmeticWhiteningSection } from '@/src/features/services/sections/CosmeticWhiteningSection';
import { TreatmentFaqSection } from '@/src/features/services/sections/TreatmentFaqSection';
import { AppointmentBanner } from '@/src/shared/ui/AppointmentBanner';
import { Button } from '@/src/shared/ui/Button';
import { ImageSection } from '@/src/shared/ui/ImageSection';
import { PageHero } from '@/src/shared/ui/PageHero';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function CosmeticDentistry() {
  return (
    <>
      <PageMeta
        title="Cosmetic Dentistry | Aurelia Dental Studio"
        description="Conservative cosmetic dentistry at Aurelia Dental Studio, including supervised teeth whitening, porcelain veneers, composite bonding, and smile design."
      />

      <PageHero
        layout="framed-band"
        kicker="Cosmetic & Aesthetic Care"
        title="Subtle, balanced smile enhancement rooted in healthy enamel."
        description="Thoughtful cosmetic dentistry respects natural facial proportions, tooth translucency, and balanced bite function."
        image={STUDIO_IMAGES.heroCosmetic}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Cosmetic Dentistry' },
        ]}
        actions={
          <>
            <Button to="/contact" variant="primary">
              Book Appointment
            </Button>
            <a
              href="#whitening"
              className="inline-flex items-center px-4 py-2.5 text-[14.5px] font-medium text-accent hover:underline"
            >
              Whitening &amp; Veneers
            </a>
          </>
        }
      />

      <ImageSection
        surface="white"
        imageSide="left"
        kicker="Personalized Evaluation"
        title="Every aesthetic plan begins with a Smile Assessment."
        paragraphs={[
          'Before discussing whitening shades or ceramic shapes, your dentist evaluates enamel thickness, gum symmetry, bite wear, and any underlying cavities or sensitivity.',
          'Together, we review natural lighting photographs and discuss what you notice most, keeping recommendations conservative and aligned with your goals.',
        ]}
        image={STUDIO_IMAGES.patientSmilePortrait}
      />

      <CosmeticWhiteningSection />

      <ImageSection
        surface="white"
        imageSide="left"
        kicker="Ceramic Craftsmanship"
        title="Porcelain Veneers"
        paragraphs={[
          'Porcelain veneers are custom-crafted, thin ceramic facings bonded to the front surfaces of teeth to refine shape, close minor gaps, or restore worn enamel edges.',
          'Because veneer preparation is a thoughtful commitment, our clinicians review enamel preservation, bite forces, and laboratory shade matching thoroughly before final impressions.',
        ]}
        bullets={[
          'Custom shade characterization using clinical porcelain guides',
          'Collaborative review of tooth length, contour, and symmetry',
          'Designed to mimic natural enamel light reflection',
        ]}
        image={STUDIO_IMAGES.porcelainVeneers}
      />

      <ImageSection
        surface="sage"
        imageSide="right"
        kicker="Minimally Invasive Care"
        title="Composite Bonding"
        paragraphs={[
          'For small corner chips, uneven incisal edges, or subtle spacing, composite bonding offers an additive approach that typically preserves nearly all natural tooth structure.',
          'Tooth-colored resin is sculpted by hand in layers, light-cured, and polished to match the luster of surrounding enamel, often completed within a single visit.',
        ]}
        image={STUDIO_IMAGES.compositeBonding}
      />

      <ImageSection
        surface="white"
        imageSide="left"
        kicker="Collaborative Preview"
        title="Smile Design & Digital Planning"
        paragraphs={[
          'Predictable cosmetic dentistry relies on careful preparation. Using studio photographs, digital measurements, and diagnostic wax-ups or trial previews when indicated, you can discuss proportions openly with your dentist.',
          'Rather than promising standardized results, every recommendation is tailored to your natural smile dynamics and oral health.',
        ]}
        image={STUDIO_IMAGES.heroHome}
      />

      <TreatmentFaqSection
        kicker="Cosmetic FAQs"
        title="Questions About Cosmetic Treatments"
        description="Practical guidance on whitening, composite bonding, veneers, and aesthetic planning."
        items={COSMETIC_FAQS}
        surface="ivory"
      />

      <AppointmentBanner
        kicker="Aesthetic Consultation"
        title="Explore conservative options for your smile."
        description="Schedule a calm smile assessment to discuss shade goals, bonding, or porcelain restorations with our team."
        buttonLabel="Book Appointment"
        image={STUDIO_IMAGES.whiteningSuite}
      />
    </>
  );
}
