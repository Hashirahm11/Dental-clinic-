export interface TreatmentStep {
  step: string;
  title: string;
  detail: string;
}

export const IMPLANT_STEPS: TreatmentStep[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    detail:
      'Discuss missing-tooth concerns, medical history, and long-term comfort goals with your restorative clinician.',
  },
  {
    step: '02',
    title: 'Clinical Assessment',
    detail:
      'Examine gum health, neighboring teeth, and jawbone volume supported by digital 3D imaging.',
  },
  {
    step: '03',
    title: 'Treatment Planning',
    detail:
      'Receive a tailored sequence covering bone preparation if needed, fixture sizing, timelines, and crown shade.',
  },
  {
    step: '04',
    title: 'Implant Procedure',
    detail:
      'Gentle, planned placement of the biocompatible titanium fixture followed by a quiet healing phase.',
  },
  {
    step: '05',
    title: 'Restoration & Follow-Up',
    detail:
      'Attachment of your custom ceramic crown or bridge and scheduled hygiene checkups to monitor tissue stability.',
  },
];

export const ORTHO_JOURNEY: TreatmentStep[] = [
  {
    step: '01',
    title: 'Diagnostic Consultation',
    detail:
      'Evaluate crowding, spacing, bite contact, and jaw comfort alongside panoramic or digital imaging.',
  },
  {
    step: '02',
    title: 'Custom Alignment Plan',
    detail:
      'Compare clear aligners and bracket options transparently with projected milestones and hygiene guidance.',
  },
  {
    step: '03',
    title: 'Active Alignment Visits',
    detail:
      'Periodic progress check-ins ensure tooth movement tracks smoothly and gums remain healthy throughout care.',
  },
  {
    step: '04',
    title: 'Retention & Follow-Up',
    detail:
      'Custom retainers protect your new tooth positions over the long term with periodic stability reviews.',
  },
];
