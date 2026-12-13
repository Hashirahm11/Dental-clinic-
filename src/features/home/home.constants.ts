export interface ClinicReason {
  title: string;
  detail: string;
}

export const CLINIC_REASONS: ClinicReason[] = [
  {
    title: 'Modern Dental Equipment',
    detail:
      'Digital intraoral imaging, CBCT 3D scans, and ergonomic treatment suites support accurate diagnostics.',
  },
  {
    title: 'Personalized Treatment Plans',
    detail:
      'Options are tailored to your tooth structure, lifestyle, and comfort priorities rather than fixed packages.',
  },
  {
    title: 'Comfortable, Unhurried Environment',
    detail:
      'Extended appointment windows allow time for questions, gentle numbing techniques, and pauses whenever needed.',
  },
  {
    title: 'Preventive-First Philosophy',
    detail:
      'We focus on preserving healthy enamel and stabilizing gum health before recommending elective procedures.',
  },
];
