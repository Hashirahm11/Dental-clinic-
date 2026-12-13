import { STUDIO_IMAGES } from '@/src/data/images';
import { CONTACT_FAQS } from '@/src/features/contact/contact.constants';
import { ConsultationChannelsSection } from '@/src/features/contact/sections/ConsultationChannelsSection';
import { LocationDirectionsSection } from '@/src/features/contact/sections/LocationDirectionsSection';
import { PostBookingSection } from '@/src/features/contact/sections/PostBookingSection';
import { TreatmentFaqSection } from '@/src/features/services/sections/TreatmentFaqSection';
import { PageHero } from '@/src/shared/ui/PageHero';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function Contact() {
  return (
    <>
      <PageMeta
        title="Contact & Book Appointment | Aurelia Dental Studio"
        description="Request a dental consultation at Aurelia Dental Studio, view editable studio hours, or connect by telephone, email, or WhatsApp."
      />

      <PageHero
        layout="split"
        kicker="Contact & Appointments"
        title="Schedule a visit or speak with our patient desk."
        description="Request an appointment time below, or contact us directly by telephone, email, or WhatsApp. Hours and contact fields are editable in src/data/clinic.ts."
        image={STUDIO_IMAGES.heroContact}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact & Book Appointment' }]}
      />

      <ConsultationChannelsSection />
      <LocationDirectionsSection />
      <PostBookingSection />

      <TreatmentFaqSection
        kicker="Scheduling Questions"
        title="Frequently Asked Contact Questions"
        description="Quick answers about booking requests, urgent appointments, and family visits."
        items={CONTACT_FAQS}
        surface="ivory"
        className="border-t-0"
      />
    </>
  );
}
