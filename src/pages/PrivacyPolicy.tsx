import { CLINIC_CONFIG } from '@/src/data/clinic';
import { LegalDocumentSection } from '@/src/features/legal/components/LegalDocumentSection';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function PrivacyPolicy() {
  return (
    <>
      <PageMeta
        title="Privacy Policy (Template) | Aurelia Dental Studio"
        description="Editable privacy policy placeholder template for Aurelia Dental Studio."
      />
      <LegalDocumentSection
        kicker="Editable Legal Template"
        title="Privacy Policy"
        notice="Template Notice: Replace this placeholder copy with privacy policy text reviewed by qualified legal counsel for your clinic’s jurisdiction."
        sections={[
          {
            heading: '1. Information Collected via Website Forms',
            body: `In this frontend demonstration of ${CLINIC_CONFIG.brandName}, information entered into the appointment request form remains strictly in your browser session and is not transmitted to an external server or database.`,
          },
          {
            heading: '2. Clinic Contact & Inquiries',
            body: 'When you configure a live clinic deployment, update this section to explain how patient contact details, appointment requests, and clinical intake records are handled and protected.',
          },
        ]}
        backLabel="Return to Contact"
        backTo="/contact"
      />
    </>
  );
}
