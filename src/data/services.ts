import { STUDIO_IMAGES, type StudioImage } from './images';

export interface ServiceHighlight {
  id: string;
  title: string;
  category: string;
  summary: string;
  to: string;
  image: StudioImage;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FEATURED_TREATMENTS: ServiceHighlight[] = [
  {
    id: 'implants',
    title: 'Dental Implants',
    category: 'Restorative',
    summary:
      'Titanium and ceramic tooth replacement planned using 3D bone imaging to support natural chewing comfort and stability.',
    to: '/services/dental-implants',
    image: STUDIO_IMAGES.implantSuite,
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    category: 'Cosmetic',
    summary:
      'Clinician-supervised brightening protocols designed around enamel sensitivity and natural shade balance.',
    to: '/services/cosmetic-dentistry#whitening',
    image: STUDIO_IMAGES.whiteningSuite,
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    category: 'Aesthetic',
    summary:
      'Conservative porcelain veneers, composite bonding, and individualized smile planning tailored to facial harmony.',
    to: '/services/cosmetic-dentistry',
    image: STUDIO_IMAGES.heroCosmetic,
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    category: 'Alignment',
    summary:
      'Discreet clear aligners and traditional bracket care to thoughtfully guide tooth position and balanced bite function.',
    to: '/services/orthodontics',
    image: STUDIO_IMAGES.clearAligners,
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    category: 'Endodontics',
    summary:
      'Calm, microscope-assisted endodontic care aimed at relieving discomfort and preserving your natural tooth.',
    to: '/services/general-dentistry#root-canal',
    image: STUDIO_IMAGES.rootCanalMicroscope,
  },
  {
    id: 'crowns',
    title: 'Dental Crowns',
    category: 'Restorative',
    summary:
      'Custom ceramic and porcelain crowns crafted to reinforce weakened teeth while blending seamlessly with nearby enamel.',
    to: '/services#restorative',
    image: STUDIO_IMAGES.dentalCrownsLab,
  },
  {
    id: 'preventive',
    title: 'Preventive Dentistry',
    category: 'General Care',
    summary:
      'Comprehensive checkups, low-dose imaging, and gentle ultrasonic hygiene to maintain healthy teeth and gums.',
    to: '/services/general-dentistry',
    image: STUDIO_IMAGES.teethCleaningPolisher,
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    category: 'Family Care',
    summary:
      'Gentle, confidence-building checkups and protective care for children and teens in a welcoming setting.',
    to: '/services/general-dentistry#family',
    image: STUDIO_IMAGES.pediatricVisit,
  },
];

export const SERVICE_DIRECTORY_CATEGORIES = [
  {
    id: 'general',
    number: '01',
    title: 'General & Preventive Dentistry',
    subtitle: 'Routine foundations for lifelong oral wellness',
    description:
      'Preventive care is the cornerstone of our practice. Regular examinations allow our team to spot subtle enamel wear, early decay, or gum changes before they require complex procedures.',
    image: STUDIO_IMAGES.treatmentSuiteBright,
    pageLink: { label: 'Explore General Dentistry', to: '/services/general-dentistry' },
    treatments: [
      {
        name: 'Dental Examinations',
        detail: 'Thorough tooth-by-tooth assessment, bite check, oral cancer screening, and digital radiographs when clinically indicated.',
      },
      {
        name: 'Professional Teeth Cleaning',
        detail: 'Gentle removal of plaque and mineralized tartar paired with stain polishing and tailored home hygiene coaching.',
      },
      {
        name: 'Tooth-Colored Fillings',
        detail: 'Conservative composite resin restorations matched to natural enamel shade for durable cavity repair.',
      },
      {
        name: 'Preventive Care & Sealants',
        detail: 'Protective fissure sealants, remineralization guidance, and nightguard assessments for clenching or grinding.',
      },
    ],
  },
  {
    id: 'cosmetic',
    number: '02',
    title: 'Cosmetic Dentistry',
    subtitle: 'Natural, conservative smile enhancement',
    description:
      'Our aesthetic philosophy emphasizes healthy proportions, realistic enamel translucency, and conservative preparation rather than artificial uniformity.',
    image: STUDIO_IMAGES.whiteningSuite,
    pageLink: { label: 'Explore Cosmetic Dentistry', to: '/services/cosmetic-dentistry' },
    treatments: [
      {
        name: 'Teeth Whitening',
        detail: 'Supervised in-studio or custom take-home whitening regimens tailored to reduce post-treatment sensitivity.',
      },
      {
        name: 'Porcelain Veneers',
        detail: 'Ultra-thin custom ceramic restorations planned collaboratively for subtle adjustments in shape, contour, or shade.',
      },
      {
        name: 'Composite Bonding',
        detail: 'Minimally invasive sculpting of tooth-colored resin to repair chipped edges or close minor spacing.',
      },
      {
        name: 'Individualized Smile Design',
        detail: 'Diagnostic photographs, digital planning, and mock-up previews prior to beginning aesthetic care.',
      },
    ],
  },
  {
    id: 'restorative',
    number: '03',
    title: 'Restorative Dentistry',
    subtitle: 'Rebuilding comfortable bite function and structural integrity',
    description:
      'When teeth are fractured, heavily restored, or missing, our restorative team plans durable solutions engineered to distribute chewing forces naturally.',
    image: STUDIO_IMAGES.implantSuite,
    pageLink: { label: 'Explore Dental Implants', to: '/services/dental-implants' },
    treatments: [
      {
        name: 'Dental Implants',
        detail: 'Biocompatible titanium fixtures supporting individual crowns or implant-retained bridges.',
      },
      {
        name: 'Dental Crowns',
        detail: 'Full-coverage porcelain or zirconia restorations protecting cracked or root-treated teeth.',
      },
      {
        name: 'Dental Bridges',
        detail: 'Fixed multi-unit ceramic restorations designed to span spaces where one or more teeth are missing.',
      },
      {
        name: 'Custom Dentures',
        detail: 'Precision-fitted partial or complete removable prosthetics prioritizing speech clarity and comfort.',
      },
    ],
  },
  {
    id: 'orthodontics',
    number: '04',
    title: 'Orthodontics',
    subtitle: 'Thoughtful tooth alignment for teens and adults',
    description:
      'Balanced tooth alignment supports easier daily cleaning and even bite contact. Following clinical evaluation, we review fixed and removable options openly.',
    image: STUDIO_IMAGES.clearAligners,
    pageLink: { label: 'Explore Orthodontics', to: '/services/orthodontics' },
    treatments: [
      {
        name: 'Clear Aligners',
        detail: 'Removable transparent trays worn sequentially to guide teeth gradually with minimal disruption to meals.',
      },
      {
        name: 'Traditional Braces',
        detail: 'Contemporary low-profile metal or ceramic brackets suited to comprehensive alignment and bite guidance.',
      },
      {
        name: 'Bite Correction Consultations',
        detail: 'Detailed assessment of crowding, spacing, overbite, crossbite, and long-term retention planning.',
      },
    ],
  },
  {
    id: 'specialized',
    number: '05',
    title: 'Specialized Treatments',
    subtitle: 'Focused clinical support under one calm roof',
    description:
      'Selected endodontic, periodontal, surgical assessment, and pediatric needs are coordinated smoothly with digital diagnostics and clear follow-up.',
    image: STUDIO_IMAGES.rootCanalMicroscope,
    pageLink: { label: 'View General & Family Care', to: '/services/general-dentistry' },
    treatments: [
      {
        name: 'Root Canal Treatment',
        detail: 'Microscope-guided cleaning and sealing of inflamed root canals to preserve natural teeth.',
      },
      {
        name: 'Periodontal & Gum Care',
        detail: 'Targeted deep hygiene therapy and monitoring for bleeding gums, pocketing, and bone support.',
      },
      {
        name: 'Wisdom Tooth Assessment',
        detail: 'Panoramic or 3D CBCT evaluation of impacted or erupting third molars and preventive management.',
      },
      {
        name: 'Pediatric Dentistry',
        detail: 'Calm, age-appropriate checkups, habit guidance, and preventive care for young patients.',
      },
    ],
  },
];

export const SERVICES_FAQS: FAQItem[] = [
  {
    id: 'srv-1',
    question: 'Do I need a referral to book a consultation for implants, cosmetics, or orthodontics?',
    answer:
      'No referral is required. You may request an initial consultation directly for any general, cosmetic, restorative, or orthodontic inquiry, and our team will coordinate any necessary diagnostic imaging.',
  },
  {
    id: 'srv-2',
    question: 'Will I receive a written treatment plan before deciding on care?',
    answer:
      'Yes. Following your clinical examination, we provide a clear summary of findings, recommended options, reasonable alternatives, and anticipated appointment sequencing so you can decide comfortably without pressure.',
  },
  {
    id: 'srv-3',
    question: 'How do I know which dental service is appropriate for my concern?',
    answer:
      'If you are unsure whether a concern calls for bonding, a crown, alignment, or preventive hygiene, simply select General Consultation or describe your goals in the appointment request form.',
  },
  {
    id: 'srv-4',
    question: 'Can multiple treatments be combined into a phased schedule?',
    answer:
      'Yes. Many patients begin by stabilizing gum health or routine preventive needs before phasing cosmetic brightening, orthodontic alignment, or restorative work according to their schedule and priorities.',
  },
];

export const IMPLANT_FAQS: FAQItem[] = [
  {
    id: 'imp-1',
    question: 'How do I find out whether I am a suitable candidate for a dental implant?',
    answer:
      'Suitability depends on overall health, gum condition, bite forces, and available jawbone volume. An in-person examination paired with 3D CBCT imaging lets your dentist evaluate your individual anatomy and discuss appropriate options.',
  },
  {
    id: 'imp-2',
    question: 'How long does the complete dental implant process typically take?',
    answer:
      'Timelines vary by patient. After implant placement, the surrounding bone typically needs several weeks to months to integrate securely before the final custom crown is attached. Your dentist will outline an individualized schedule during planning.',
  },
  {
    id: 'imp-3',
    question: 'What is the difference between a single implant crown and an implant-supported bridge?',
    answer:
      'A single implant supports one individual replacement tooth without altering adjacent natural teeth. When multiple neighboring teeth are missing, two or more implants may be planned to support a multi-unit bridge.',
  },
  {
    id: 'imp-4',
    question: 'How should I care for a dental implant once restored?',
    answer:
      'Daily brushing, interdental cleaning around the implant crown, and regular professional hygiene visits are essential to keep surrounding gum tissue healthy over the long term.',
  },
];

export const COSMETIC_FAQS: FAQItem[] = [
  {
    id: 'cos-1',
    question: 'Should dental health be checked before whitening or veneers?',
    answer:
      'Yes. Treating any active decay, leaky fillings, or gum inflammation prior to cosmetic care helps protect your comfort and ensures aesthetic restorations rest on a healthy foundation.',
  },
  {
    id: 'cos-2',
    question: 'What is the difference between porcelain veneers and composite bonding?',
    answer:
      'Composite bonding sculpts tooth-colored resin directly onto the tooth in a conservative, often single-visit procedure. Porcelain veneers are custom ceramic shells crafted in a dental laboratory for refined translucency and stain resistance.',
  },
  {
    id: 'cos-3',
    question: 'Does professional teeth whitening work on existing crowns or fillings?',
    answer:
      'Whitening gels brighten natural tooth enamel only; existing ceramic crowns, veneers, and composite fillings do not change shade. Your clinician will review existing restorations during your shade assessment.',
  },
  {
    id: 'cos-4',
    question: 'Can I preview potential changes before committing to veneers or bonding?',
    answer:
      'During smile design planning, photographs, digital simulations, or temporary trial mock-ups may be used so you and your dentist can review proportions together before final fabrication.',
  },
];

export const ORTHO_FAQS: FAQItem[] = [
  {
    id: 'ort-1',
    question: 'Are clear aligners suitable for every orthodontic concern?',
    answer:
      'Clear aligners manage many mild-to-moderate crowding, spacing, and alignment cases effectively, while certain complex tooth movements or bite corrections may be better served by traditional braces. A clinical exam clarifies which approach fits your goals.',
  },
  {
    id: 'ort-2',
    question: 'How many hours per day are clear aligners worn?',
    answer:
      'Clear aligners are typically worn consistently throughout the day and night, removed only for eating, drinking anything other than plain water, brushing, and flossing, according to your treating clinician’s instructions.',
  },
  {
    id: 'ort-3',
    question: 'Is orthodontic treatment only for teenagers?',
    answer:
      'Not at all. Many adults pursue orthodontic care to improve alignment, address shifting teeth, or prepare space for restorative dentistry, provided gums and supporting bone are healthy.',
  },
  {
    id: 'ort-4',
    question: 'Will I need a retainer after orthodontic treatment?',
    answer:
      'Yes. Teeth naturally tend to shift gradually over time, so custom removable or fixed retainers are an essential part of protecting your alignment once active movement finishes.',
  },
];

export const GENERAL_FAQS: FAQItem[] = [
  {
    id: 'gen-1',
    question: 'How often should I schedule a routine dental examination and cleaning?',
    answer:
      'Many patients visit every six months, though your dentist may recommend shorter or longer recall intervals based on your individual gum health, plaque buildup, and restorative history.',
  },
  {
    id: 'gen-2',
    question: 'Is root canal treatment uncomfortable?',
    answer:
      'Modern local anesthesia and calm clinical pacing aim to keep root canal procedures comfortable, often comparable to having a routine filling placed, while resolving the underlying toothache.',
  },
  {
    id: 'gen-3',
    question: 'When should a child have their first dental visit?',
    answer:
      'Early, gentle visits help children become familiar with the dental studio environment and let parents receive practical brushing and dietary guidance as primary teeth emerge.',
  },
  {
    id: 'gen-4',
    question: 'What are early signs of gum inflammation to watch for?',
    answer:
      'Bleeding during brushing or flossing, persistent bad breath, or tender, swollen gum margins are common early signals worth having assessed during a hygiene and periodontal checkup.',
  },
];
