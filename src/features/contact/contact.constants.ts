import type { FAQItem } from '@/src/data/services';

export const APPOINTMENT_SERVICE_OPTIONS = [
  'General Consultation & Checkup',
  'Teeth Cleaning & Hygiene',
  'Dental Implants',
  'Cosmetic Dentistry / Teeth Whitening',
  'Porcelain Veneers or Composite Bonding',
  'Orthodontics / Clear Aligners',
  'Root Canal Assessment',
  'Children’s & Family Dentistry',
  'Urgent Tooth Concern',
] as const;

export const APPOINTMENT_TIME_SLOTS = [
  'Morning (08:30 to 12:00)',
  'Midday (12:00 to 15:00)',
  'Late Afternoon (15:00 to 18:00)',
  'Saturday Morning (09:00 to 14:00)',
] as const;

export const CONTACT_FAQS: FAQItem[] = [
  {
    id: 'cnt-1',
    question: 'Does submitting the online form immediately lock in my appointment?',
    answer:
      'In this frontend preview, submitting the form validates your details and prepares a request summary. In a live clinic deployment connected to a scheduling desk, staff confirm exact room and clinician availability by phone or email.',
  },
  {
    id: 'cnt-2',
    question: 'What is the fastest way to inquire about an urgent toothache?',
    answer:
      'For sudden tooth pain, swelling, or a broken restoration, calling the clinic telephone line directly during opening hours allows our team to prioritize same-day or next-available triage assessment.',
  },
  {
    id: 'cnt-3',
    question: 'Can I request consecutive appointments for family members?',
    answer:
      'Yes. Mention the number of family members and preferred day in the Notes field, and our coordinator will arrange neighboring or overlapping slots where possible.',
  },
];

export const POST_BOOKING_STEPS = [
  {
    step: '01',
    title: 'Request Prepared',
    detail: 'Your preferred date, time window, and treatment interest are validated immediately.',
  },
  {
    step: '02',
    title: 'Coordinator Review',
    detail:
      'A clinic coordinator matches your request against clinician and treatment suite availability.',
  },
  {
    step: '03',
    title: 'Personal Confirmation',
    detail: 'The clinic contacts you via phone, email, or WhatsApp to finalize your exact time.',
  },
  {
    step: '04',
    title: 'Pre-Visit Notes',
    detail: 'You receive arrival directions, parking notes, and simple first-visit preparation tips.',
  },
];
