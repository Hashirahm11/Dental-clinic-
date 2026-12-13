import { STUDIO_IMAGES, type StudioImage } from './images';
import type { SearchableFAQ } from '@/src/features/resources/faqFilter';

export interface AftercareGuide {
  id: string;
  topic: string;
  summary: string;
  checklist: string[];
  image: StudioImage;
}

export const FIRST_VISIT_STEPS = [
  {
    step: '01',
    title: 'Calm Arrival & Intake',
    detail:
      'Arrive a few minutes early in our reception lounge. Share your medical history, medications, and any dental sensitivities or comfort requests.',
  },
  {
    step: '02',
    title: 'Unhurried Conversation',
    detail:
      'Before examining your teeth, your dentist listens to what prompted your visit, whether routine prevention, sensitivity, or long-term smile goals.',
  },
  {
    step: '03',
    title: 'Comprehensive Assessment',
    detail:
      'We evaluate teeth, existing restorations, gums, jaw joints, and bite contact, taking low-dose digital radiographs only where clinically appropriate.',
  },
  {
    step: '04',
    title: 'Collaborative Review',
    detail:
      'Review your findings together on chairside screens and leave with a clear written summary of priorities and optional next steps.',
  },
];

export const APPOINTMENT_PREPARATION = [
  'Bring a current list of prescription medications, supplements, and any known allergies.',
  'If you have recent dental X-rays (taken within the past 12 months), let our team know so unnecessary repeat imaging can be avoided.',
  'Note any tooth sensitivity to temperature, biting, or flossing so we can check specific areas carefully.',
  'Let us know in advance if you experience dental anxiety so we can schedule extra time, breaks, or quiet accommodations.',
];

export const AFTERCARE_GUIDES: AftercareGuide[] = [
  {
    id: 'after-cleaning',
    topic: 'Routine Hygiene & Deep Cleaning',
    summary: 'Supporting gum comfort and clean enamel following ultrasonic scaling and polishing.',
    checklist: [
      'Mild gum tenderness or sensitivity to cold can occur briefly for 24 to 48 hours.',
      'Brush gently with a soft-bristled brush and lukewarm water the same evening.',
      'Follow your hygienist’s interdental brush or floss sizing guidance between visits.',
    ],
    image: STUDIO_IMAGES.preventiveFlossing,
  },
  {
    id: 'after-whitening',
    topic: 'Teeth Whitening Maintenance',
    summary: 'Protecting freshly brightened enamel during the initial post-whitening window.',
    checklist: [
      'Avoid deeply pigmented foods and beverages (coffee, red wine, tea, curry) for 48 hours if advised.',
      'Use desensitizing toothpaste if brief temperature sensitivity occurs.',
      'Attend routine checkups before repeating any touch-up gel applications.',
    ],
    image: STUDIO_IMAGES.shadeGuide,
  },
  {
    id: 'after-implant',
    topic: 'Implant & Minor Oral Procedures',
    summary: 'General recovery habits to protect healing tissue; always follow your dentist’s written sheet first.',
    checklist: [
      'Rest quietly for the remainder of the procedure day and avoid vigorous rinsing for the first 24 hours.',
      'Choose soft, cool-to-lukewarm foods and chew on the opposite side while tissue settles.',
      'Contact the clinic promptly if swelling worsens after day three or if unexpected discomfort arises.',
    ],
    image: STUDIO_IMAGES.implantBridgeModel,
  },
  {
    id: 'after-aligners',
    topic: 'Clear Aligners & Orthodontic Care',
    summary: 'Daily habits for keeping trays clear and teeth healthy throughout movement.',
    checklist: [
      'Remove aligners before eating or drinking hot or colored beverages, and rinse before reinserting.',
      'Brush and floss after meals so food debris is not trapped beneath aligner trays.',
      'Clean trays gently using cool water and recommended aligner cleansers, never hot water.',
    ],
    image: STUDIO_IMAGES.alignerModel,
  },
];

export const PATIENT_RESOURCE_FAQS: SearchableFAQ[] = [
  {
    id: 'res-1',
    category: 'First Visit',
    question: 'How long should I set aside for a first new-patient consultation?',
    answer:
      'We typically allow 45 to 60 minutes for an initial comprehensive examination so there is plenty of time to review your history, take digital images if needed, and talk through findings unhurriedly.',
  },
  {
    id: 'res-2',
    category: 'First Visit',
    question: 'Will my teeth be cleaned at the very first appointment?',
    answer:
      'In many routine cases, a preventive hygiene cleaning can take place during your initial visit or in an adjacent hygiene block. If detailed gum therapy or diagnostic planning is needed first, your clinician will explain why.',
  },
  {
    id: 'res-3',
    category: 'Comfort & Anxiety',
    question: 'What options exist if I feel nervous about dental appointments?',
    answer:
      'Please tell us when requesting your appointment. Our team offers unhurried scheduling, clear step-by-step explanations before any step begins, hand-signal pauses at any moment, and quiet comfort accommodations.',
  },
  {
    id: 'res-4',
    category: 'Treatments',
    question: 'How do I choose between whitening, bonding, and porcelain veneers?',
    answer:
      'Each option addresses different needs: whitening brightens natural enamel shade, bonding repairs minor edges or gaps conservatively, and veneers refine shape and surface aesthetics. A smile assessment clarifies which suits your teeth best.',
  },
  {
    id: 'res-5',
    category: 'Treatments',
    question: 'What happens if a tooth hurts suddenly or a crown feels loose?',
    answer:
      'Contact the clinic directly by phone so our team can assess urgency and prioritize an evaluation slot. Keep any loose crown safely in a clean container and avoid chewing on that side.',
  },
  {
    id: 'res-6',
    category: 'Billing & Scheduling',
    question: 'Do I receive a clear fee outline before treatment begins?',
    answer:
      'Yes. We provide a written fee estimate alongside your proposed treatment plan prior to scheduling procedures so there are no surprises.',
  },
  {
    id: 'res-7',
    category: 'Billing & Scheduling',
    question: 'How much notice is needed if I must reschedule an appointment?',
    answer:
      'We kindly request at least 24 to 48 hours notice whenever possible so reserved clinical time can be offered to another patient awaiting care.',
  },
];

export const PAYMENT_INSURANCE_INFO = {
  heading: 'Transparent Fee Estimates & Insurance Guidance',
  intro:
    'Customize this section in src/data/resources.ts with your clinic’s accepted dental benefit plans, itemized billing workflow, and payment methods.',
  cards: [
    {
      title: 'Written Pre-Treatment Estimates',
      body: 'Every recommended procedure includes an itemized estimate reviewed with you before treatment is scheduled, including alternative options where clinically suitable.',
    },
    {
      title: 'Dental Insurance & Reimbursement Support',
      body: 'Editable placeholder: Specify whether your clinic submits claims directly on patients’ behalf or provides itemized procedure codes and receipts for out-of-network reimbursement.',
    },
    {
      title: 'Phased Care & Payment Options',
      body: 'Editable placeholder: Detail accepted cards, phased appointment billing for multi-stage care (such as implants or orthodontics), and administrative contact details.',
    },
  ],
};

export const EDUCATIONAL_DISCLAIMER =
  'Clinical Disclaimer: All educational materials, treatment descriptions, and aftercare checklists on this website are provided for general informational purposes only and do not constitute dental or medical advice, diagnosis, or a substitute for an in-person examination by a qualified dental professional.';
