import { STUDIO_IMAGES } from '@/src/data/images';
import { IMPLANT_FAQS } from '@/src/data/services';
import { ImplantDiagnosticsSection } from '@/src/features/services/sections/ImplantDiagnosticsSection';
import { ImplantStepsSection } from '@/src/features/services/sections/ImplantStepsSection';
import { TreatmentFaqSection } from '@/src/features/services/sections/TreatmentFaqSection';
import { AppointmentBanner } from '@/src/shared/ui/AppointmentBanner';
import { Button } from '@/src/shared/ui/Button';
import { ImageSection } from '@/src/shared/ui/ImageSection';
import { PageHero } from '@/src/shared/ui/PageHero';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function DentalImplants() {
  return (
    <>
      <PageMeta
        title="Dental Implants | Aurelia Dental Studio"
        description="Learn how dental implants replace missing teeth using 3D CBCT planning, biocompatible fixtures, and custom ceramic restorations."
      />

      <PageHero
        layout="split"
        kicker="Restorative Dentistry"
        title="Thoughtfully planned dental implants for natural tooth replacement."
        description="Dental implants provide a stable foundation for single crowns or multi-tooth bridges, planned around your individual jawbone and bite anatomy."
        image={STUDIO_IMAGES.heroImplants}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Dental Implants' },
        ]}
        actions={
          <>
            <Button to="/contact" variant="primary">
              Book Appointment
            </Button>
            <a
              href="#process"
              className="inline-flex items-center px-4 py-2.5 text-[14.5px] font-medium text-accent hover:underline"
            >
              Treatment Steps
            </a>
          </>
        }
      />

      <ImageSection
        surface="ivory"
        imageSide="left"
        kicker="How Implants Work"
        title="Understanding Dental Implants"
        paragraphs={[
          'A dental implant is a small, biocompatible post, most commonly medical-grade titanium, placed gently within the jawbone to serve as an artificial tooth root. Once the surrounding bone heals around the fixture, a custom abutment and ceramic crown are secured on top.',
          'Because an implant anchors directly in bone rather than relying on neighboring teeth for support, adjacent healthy enamel does not need to be filed down as it would for a conventional bridge.',
        ]}
        image={STUDIO_IMAGES.implantSuite}
      />

      <ImageSection
        surface="white"
        imageSide="right"
        kicker="Individual Assessment"
        title="Who May Benefit from Dental Implants?"
        paragraphs={[
          'Adults missing a single tooth, several adjacent teeth, or seeking greater stability for dentures often inquire about implant care. Suitability is always evaluated individually during an exam.',
          'Your dentist assesses gum stability, bite pressure, overall medical factors, and jawbone thickness. If bone volume is limited or gum inflammation is present, preparatory care or alternative restorations such as bridges are discussed transparently.',
        ]}
        bullets={[
          'Single-tooth replacement that preserves neighboring natural teeth',
          'Multi-unit implant-supported bridges for wider gaps',
          'Comprehensive assessment of bone density, gums, and bite balance first',
        ]}
        image={STUDIO_IMAGES.implantBridgeModel}
      />

      <ImplantStepsSection />
      <ImplantDiagnosticsSection />

      <ImageSection
        surface="ivory"
        imageSide="left"
        kicker="Healing & Maintenance"
        title="Recovery and Long-Term Aftercare"
        paragraphs={[
          'Mild localized tenderness or swelling for a few days after implant placement is common and usually managed with rest, gentle oral hygiene, and a soft diet.',
          'Following your treating dentist’s written post-operative instructions and attending scheduled follow-up reviews supports predictable healing and long-term gum health.',
        ]}
        bullets={[
          'Avoid chewing directly on the surgical site during early healing',
          'Keep adjacent teeth gently brushed and follow prescribed rinse routines',
          'Maintain routine professional cleanings once your final crown is placed',
        ]}
        image={STUDIO_IMAGES.implantProsthetic}
      />

      <TreatmentFaqSection
        kicker="Implant FAQs"
        title="Common Questions About Dental Implants"
        description="General educational answers to help you prepare for an individual implant consultation."
        items={IMPLANT_FAQS}
        surface="white"
      />

      <AppointmentBanner
        kicker="Implant Consultation"
        title="Discuss your tooth replacement options one-on-one."
        description="Book a diagnostic evaluation to review 3D imaging, timelines, and restorative choices tailored to your smile."
        buttonLabel="Book Appointment"
        image={STUDIO_IMAGES.implantSuite}
      />
    </>
  );
}
