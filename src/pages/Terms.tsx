import { CLINIC_CONFIG } from '@/src/data/clinic';
import { LegalDocumentSection } from '@/src/features/legal/components/LegalDocumentSection';
import { PageMeta } from '@/src/shared/ui/PageMeta';

export default function Terms() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions (Template) | Aurelia Dental Studio"
        description="Editable terms and conditions placeholder template for Aurelia Dental Studio."
      />
      <LegalDocumentSection
        kicker="Editable Legal Template"
        title="Terms & Conditions"
        notice="Template Notice: Customize these terms with clinic policies reviewed by appropriate professional advisors prior to publishing live."
        sections={[
          {
            heading: '1. Informational Content Only',
            body: `Descriptions of dental treatments on the ${CLINIC_CONFIG.brandName} website are provided for general patient education and do not substitute for an individual examination, diagnosis, or treatment plan from a licensed dental professional.`,
          },
          {
            heading: '2. Appointment Requests',
            body: 'Submitting an appointment inquiry does not guarantee or confirm a clinical time slot until reviewed and confirmed by clinic reception staff.',
          },
        ]}
        backLabel="Return Home"
        backTo="/"
      />
    </>
  );
}
