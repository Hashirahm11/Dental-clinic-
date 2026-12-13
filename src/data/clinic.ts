import { STUDIO_IMAGES, type StudioImage } from './images';

export interface OpeningHour {
  day: string;
  hours: string;
  isClosed?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  focusAreas: string[];
  image: StudioImage;
}

export interface ClinicValue {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface TechnologyFeature {
  id: string;
  title: string;
  category: string;
  summary: string;
  patientBenefit: string;
  image: StudioImage;
}

export const CLINIC_CONFIG = {
  brandName: 'Aurelia Dental Studio',
  shortName: 'Aurelia',
  tagline: 'Thoughtful preventive, restorative, and aesthetic dentistry in a calm architectural setting.',
  sampleNotice: 'Sample studio profile; customize contact details, clinician names, and hours in src/data/clinic.ts',
  contact: {
    phoneDisplay: '+1 (555) 014-8920',
    phoneHref: 'tel:+15550148920',
    emailDisplay: 'appointments@aureliadental.example',
    emailHref: 'mailto:appointments@aureliadental.example',
    whatsappNumber: '15550148920',
    whatsappHref:
      'https://wa.me/15550148920?text=Hello%20Aurelia%20Dental%20Studio%2C%20I%20would%20like%20to%20request%20an%20appointment.',
    whatsappDisplay: '+1 (555) 014-8920 (WhatsApp)',
    addressLine1: '[Your Clinic Street Address, Suite 200]',
    addressLine2: '[City, State / Region, Postal Code]',
    directionsNote:
      'Replace this editable location card with your clinic street address, parking notes, transit access, and interactive map embed when publishing.',
  },
  openingHours: [
    { day: 'Monday', hours: '08:30 – 18:00' },
    { day: 'Tuesday', hours: '08:30 – 18:00' },
    { day: 'Wednesday', hours: '08:30 – 19:00' },
    { day: 'Thursday', hours: '08:30 – 18:00' },
    { day: 'Friday', hours: '08:30 – 16:30' },
    { day: 'Saturday', hours: '09:00 – 14:00' },
    { day: 'Sunday', hours: 'Closed', isClosed: true },
  ] satisfies OpeningHour[],
  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
  ],
  trustIndicators: [
    {
      label: 'Experienced Clinicians',
      detail: 'Collaborative care across general, restorative, cosmetic, and orthodontic dentistry.',
    },
    {
      label: 'Modern Studio Suites',
      detail: 'Quiet, sunlit treatment rooms equipped with digital imaging and intraoral scanning.',
    },
    {
      label: 'Patient-First Pace',
      detail: 'Unhurried consultations with clear explanations before any treatment begins.',
    },
    {
      label: 'Preventive Focus',
      detail: 'Evidence-informed long-term care centered on preserving natural tooth structure.',
    },
  ],
  values: [
    {
      id: 'comfort',
      number: '01',
      title: 'Unhurried Patient Comfort',
      description:
        'From sound-softened reception lounges to unhurried appointment blocks, every visit is structured around reducing clinical anxiety and listening closely to your priorities.',
    },
    {
      id: 'transparency',
      number: '02',
      title: 'Clear, Transparent Guidance',
      description:
        'You will always see your digital scans and photographs alongside written treatment options, timelines, and alternatives before deciding how you wish to proceed.',
    },
    {
      id: 'prevention',
      number: '03',
      title: 'Conservative Preventive Focus',
      description:
        'We prioritize preserving healthy enamel and supporting gum stability so restorative or cosmetic interventions remain minimal, durable, and harmonious.',
    },
    {
      id: 'precision',
      number: '04',
      title: 'Modern Clinical Precision',
      description:
        'Low-dose digital radiography, 3D cone-beam planning, and high-magnification optics allow our clinicians to diagnose clearly and plan predictable care.',
    },
  ] satisfies ClinicValue[],
  team: [
    {
      id: 'claire-chen',
      name: 'Dr. Claire Bennett',
      role: 'Lead Restorative & Cosmetic Dentist',
      specialty: 'Restorative & Aesthetic Care',
      bio: 'Sample clinician profile: Dr. Bennett focuses on conservative aesthetic dentistry, custom porcelain restorations, and comprehensive full-mouth care planning.',
      focusAreas: ['Smile Design', 'Porcelain Veneers', 'Composite Bonding'],
      image: STUDIO_IMAGES.teamLeadFemale,
    },
    {
      id: 'kenji-watanabe',
      name: 'Dr. Kenji Takahashi',
      role: 'Implant & Microscopic Endodontic Clinician',
      specialty: 'Implantology & Endodontics',
      bio: 'Sample clinician profile: Dr. Takahashi specializes in 3D-guided dental implant restoration and microscope-assisted root canal therapy.',
      focusAreas: ['Dental Implants', 'Microscopic Endodontics', 'Ceramic Crowns'],
      image: STUDIO_IMAGES.teamLeadDoctor1,
    },
    {
      id: 'benjamin-fong',
      name: 'Dr. Benjamin Fong',
      role: 'General, Preventive & Family Dentist',
      specialty: 'Preventive & Family Care',
      bio: 'Sample clinician profile: Dr. Fong leads routine family checkups, periodontal maintenance, and gentle preventive visits for adults and children.',
      focusAreas: ['Preventive Exams', 'Family Dentistry', 'Restorative Fillings'],
      image: STUDIO_IMAGES.teamLeadDoctor2,
    },
    {
      id: 'hannah-patel',
      name: 'Dr. Hannah Morales',
      role: 'Orthodontic & Clear Aligner Lead',
      specialty: 'Orthodontics & Bite Alignment',
      bio: 'Sample clinician profile: Dr. Morales provides individualized orthodontic assessments using both digital clear aligners and fixed bracket systems.',
      focusAreas: ['Clear Aligners', 'Traditional Braces', 'Bite Assessment'],
      image: STUDIO_IMAGES.teamConsultation,
    },
  ] satisfies TeamMember[],
  technologies: [
    {
      id: 'cbct',
      title: '3D Cone-Beam Computed Tomography (CBCT)',
      category: 'Diagnostic Imaging',
      summary:
        'High-resolution three-dimensional imaging provides clear anatomical views of bone volume, sinus contours, and root geometry prior to implant or endodontic care.',
      patientBenefit: 'Supports accurate surgical planning with low radiation exposure and brief scan times.',
      image: STUDIO_IMAGES.cbctScanner,
    },
    {
      id: 'digital-charting',
      title: 'Digital Intraoral Radiography & Charting',
      category: 'Chairside Diagnostics',
      summary:
        'Instant digital radiographs appear chairside so your dentist can walk you through tooth structure, existing restorations, and gum support in plain language.',
      patientBenefit: 'Makes every diagnosis visual, collaborative, and easy to understand.',
      image: STUDIO_IMAGES.digitalCharting,
    },
    {
      id: 'microscopy',
      title: 'High-Magnification Clinical Microscopy',
      category: 'Precision Optics',
      summary:
        'Ceiling-mounted surgical optics and shadow-free LED illumination assist during delicate root canal procedures, crown margins, and composite layering.',
      patientBenefit: 'Helps preserve healthy tooth structure through fine visual detail.',
      image: STUDIO_IMAGES.heroServices,
    },
    {
      id: 'panoramic',
      title: 'Digital Panoramic & Orthodontic Imaging',
      category: 'Full-Arch Assessment',
      summary:
        'Single-capture panoramic radiography gives clinicians a clear overview of wisdom teeth, jaw joints, and tooth eruption patterns.',
      patientBenefit: 'Comfortable extraoral imaging without invasive intraoral trays.',
      image: STUDIO_IMAGES.digitalXrayUnit,
    },
  ] satisfies TechnologyFeature[],
  patientJourney: [
    {
      step: '01',
      title: 'Initial Consultation',
      description:
        'Share your dental history, comfort preferences, and goals in a calm, non-clinical conversation before sitting in the treatment chair.',
      image: STUDIO_IMAGES.receptionLounge,
    },
    {
      step: '02',
      title: 'Comprehensive Examination',
      description:
        'Your dentist conducts a thorough tooth, gum, and bite check supported by digital imaging or scans only where clinically helpful.',
      image: STUDIO_IMAGES.digitalCharting,
    },
    {
      step: '03',
      title: 'Personalized Treatment Plan',
      description:
        'Receive a clear written roadmap outlining preventive priorities, available treatment options, sequencing, and expected timelines.',
      image: STUDIO_IMAGES.heroHome,
    },
    {
      step: '04',
      title: 'Care & Ongoing Follow-Up',
      description:
        'Appointments move at your pace with attentive post-visit check-ins and tailored hygiene schedules to protect long-term oral health.',
      image: STUDIO_IMAGES.treatmentSuiteBright,
    },
  ],
};
