export interface StudioImage {
  src: string;
  alt: string;
}

export const STUDIO_IMAGES = {
  // Distinct Hero Photographs (9 pages, zero repetition)
  heroHome: {
    src: '/src/assets/images/home_hero_studio_1797174579968.jpg',
    alt: 'Dentist reviewing a digital smile consultation plan on a tablet with a relaxed patient in a sunlit studio',
  },
  heroAbout: {
    src: '/images/hero/about-hero.jpg',
    alt: 'Warm modern dental studio interior featuring minimalist cabinetry and calm natural lighting',
  },
  heroServices: {
    src: '/images/hero/services-hero.jpg',
    alt: 'Ceiling-mounted precision dental microscope and clinical LED illumination inside a treatment suite',
  },
  heroImplants: {
    src: '/images/hero/implants-hero.jpg',
    alt: 'Private dental treatment room equipped with ergonomic chair, wood cabinetry, and digital charting monitor',
  },
  heroCosmetic: {
    src: '/src/assets/images/cosmetic_smile_editorial_1797174580601.jpg',
    alt: 'Woman smiling naturally in soft daylight inside a serene neutral-toned interior',
  },
  heroOrthodontics: {
    src: '/images/hero/orthodontics-hero.jpg',
    alt: 'Bright minimalist architectural orthodontic clinic waiting space with clean white lines',
  },
  heroGeneral: {
    src: '/images/hero/general-hero.jpg',
    alt: 'Child smiling calmly during a gentle dental checkup with a gloved clinician',
  },
  heroResources: {
    src: '/images/hero/resources-hero.jpg',
    alt: 'Modern dental operatory overlooking greenery with digital monitoring equipment',
  },
  heroContact: {
    src: '/images/hero/contact-hero.jpg',
    alt: 'Clean dental consultation and treatment suite with natural window light',
  },

  // Clinic Spaces & Atmosphere
  receptionLounge: {
    src: '/src/assets/images/boutique_reception_1797174581000.jpg',
    alt: 'Calm clinic reception lounge with travertine desk, sage armchairs, and indoor olive tree',
  },
  treatmentSuiteBright: {
    src: '/images/clinic/surgery-suite.jpg',
    alt: 'Bright dental treatment room with garden-facing glass doors and modern operatory chair',
  },
  treatmentSuiteModern: {
    src: '/images/clinic/treatment-suite-2.jpg',
    alt: 'Spacious contemporary consultation and dental treatment suite with panoramic monitor',
  },
  clinicalWorkstation: {
    src: '/images/clinic/clinical-workstation.jpg',
    alt: 'Sterilized stainless dental instruments neatly arranged on a clinical workstation',
  },
  operatoryChair: {
    src: '/images/clinic/treatment-suite-1.jpg',
    alt: 'Ergonomic cream leather dental treatment chair with overhead instrumentation cart',
  },
  clinicHallway: {
    src: '/images/clinic/waiting-gallery.jpg',
    alt: 'Clean contemporary clinical corridor and patient treatment bay',
  },
  operatoryLight: {
    src: '/images/clinic/operatory-light.jpg',
    alt: 'Modern dental chair and clinical lighting inside a quiet studio suite',
  },
  orthoStudio: {
    src: '/images/clinic/ortho-studio.jpg',
    alt: 'Focused dental treatment chair and imaging workstation',
  },

  // Services & Clinical Procedures
  implantSuite: {
    src: '/src/assets/images/implant_precision_suite_1797174583505.jpg',
    alt: 'Titanium dental implant fixture and custom ceramic crown resting on travertine stone beside a dental mirror',
  },
  implantBridgeModel: {
    src: '/images/services/dental-implants.jpg',
    alt: 'Clinical dental model demonstrating implant abutments and restorative bridge alignment',
  },
  implantProsthetic: {
    src: '/images/services/implant-prosthetic.jpg',
    alt: 'Close-up of precision restorative dental implant components',
  },
  whiteningSuite: {
    src: '/src/assets/images/teeth_whitening_suite_1797174585320.jpg',
    alt: 'Sunlit dental suite with ivory chair and porcelain shade guide on a clean clinical tray',
  },
  whiteningRoom: {
    src: '/images/services/whitening-room.jpg',
    alt: 'Dedicated teeth whitening and cosmetic consultation chair',
  },
  shadeGuide: {
    src: '/images/services/whitening-shade.jpg',
    alt: 'Clinical tooth shade guide arranged from natural bright to warm enamel tones',
  },
  porcelainVeneers: {
    src: '/images/services/porcelain-veneers.jpg',
    alt: 'Ceramic shade selection tabs used during personalized cosmetic planning',
  },
  compositeBonding: {
    src: '/images/services/composite-bonding.jpg',
    alt: 'Precision light-curing dental procedure performed in clinic',
  },
  clearAligners: {
    src: '/images/services/aligner-tray.jpg',
    alt: 'Pair of custom-molded transparent orthodontic clear aligner trays',
  },
  alignerModel: {
    src: '/images/services/clear-aligners.jpg',
    alt: 'Patient wearing a discreet clear orthodontic aligner tray',
  },
  dentalBraces: {
    src: '/images/services/dental-braces.jpg',
    alt: 'Smiling teen patient wearing orthodontic braces',
  },
  dentalCrownsLab: {
    src: '/images/services/dental-crowns.jpg',
    alt: 'Dental ceramic technician crafting custom restorative crowns and bridge models',
  },
  rootCanalMicroscope: {
    src: '/images/services/root-canal.jpg',
    alt: 'High-magnification dental microscope used for endodontic and root canal care',
  },
  teethCleaningPolisher: {
    src: '/images/services/teeth-cleaning.jpg',
    alt: 'Precision dental prophylaxis polishing instrument used during hygiene appointments',
  },
  preventiveFlossing: {
    src: '/images/services/preventive-hygiene.jpg',
    alt: 'Preventive oral hygiene demonstration focusing on interdental cleaning',
  },
  pediatricVisit: {
    src: '/images/services/pediatric-care.jpg',
    alt: 'Young child smiling comfortably during a first family dental visit',
  },
  gumCareBrush: {
    src: '/images/services/gum-care.jpg',
    alt: 'Soft-bristle oral hygiene brushes arranged for gentle periodontal care',
  },

  // Dental Team Portraits
  teamLeadFemale: {
    src: '/src/assets/images/dentist_female_lead_1797174583616.jpg',
    alt: 'Female restorative and cosmetic dentist wearing tailored forest-green clinical scrubs in a bright studio',
  },
  teamLeadDoctor1: {
    src: '/images/team/dentist-lead-1.jpg',
    alt: 'Dentist standing beside an optical microscope in a modern treatment room',
  },
  teamLeadDoctor2: {
    src: '/images/team/dentist-lead-2.jpg',
    alt: 'Senior general and restorative dentist smiling inside the clinic',
  },
  teamConsultation: {
    src: '/images/team/dentist-consultation.jpg',
    alt: 'Dentist speaking calmly with a patient during an examination',
  },

  // Patients & Comfort
  patientSmileWarm: {
    src: '/images/patients/patient-smile-1.jpg',
    alt: 'Patient smiling warmly outdoors with healthy natural teeth',
  },
  patientSmileMan: {
    src: '/images/patients/patient-smile-2.jpg',
    alt: 'Adult patient smiling comfortably in a studio portrait',
  },
  patientSmileGroup: {
    src: '/images/patients/patient-smile-3.jpg',
    alt: 'Patients smiling together with healthy natural smiles',
  },
  patientSmilePortrait: {
    src: '/images/patients/patient-smile-4.jpg',
    alt: 'Smiling woman portrait in natural light',
  },
  patientBracesTeen: {
    src: '/images/patients/patient-braces.jpg',
    alt: 'Smiling young patient during orthodontic care',
  },
  patientVisitChair: {
    src: '/images/patients/patient-visit.jpg',
    alt: 'Patient relaxed during an unhurried dental consultation',
  },

  // Technology & Imaging
  digitalCharting: {
    src: '/images/technology/digital-charting.jpg',
    alt: 'Digital dental radiograph and clinical charting monitor in a modern examination suite',
  },
  cbctScanner: {
    src: '/images/technology/cbct-scanner.jpg',
    alt: '3D Cone Beam CT dental imaging unit in a dedicated radiology bay',
  },
  digitalXrayUnit: {
    src: '/images/technology/digital-xray-unit.jpg',
    alt: 'Digital panoramic and 3D dental imaging unit',
  },
  panoramicXray: {
    src: '/images/technology/panoramic-xray.jpg',
    alt: 'Digital panoramic dental radiograph showing full jaw and tooth alignment',
  },
  microscopeOptics: {
    src: '/images/technology/microscope-optics.jpg',
    alt: 'Bright dental operatory equipped with precision optics and digital monitoring',
  },
} as const satisfies Record<string, StudioImage>;
