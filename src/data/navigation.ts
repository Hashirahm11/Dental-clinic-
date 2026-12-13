export interface NavItem {
  label: string;
  to: string;
  hasDropdown?: boolean;
}

export interface DropdownServiceLink {
  label: string;
  description: string;
  to: string;
}

export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Patient Resources', to: '/patient-resources' },
  { label: 'Contact', to: '/contact' },
];

export const SERVICES_DROPDOWN_ITEMS: DropdownServiceLink[] = [
  {
    label: 'All Dental Services',
    description: 'Complete overview of general, restorative, and specialist treatments.',
    to: '/services',
  },
  {
    label: 'Dental Implants',
    description: 'Single and multi-tooth replacement planned with 3D digital imaging.',
    to: '/services/dental-implants',
  },
  {
    label: 'Cosmetic Dentistry',
    description: 'Teeth whitening, porcelain veneers, composite bonding, and smile design.',
    to: '/services/cosmetic-dentistry',
  },
  {
    label: 'Orthodontics',
    description: 'Clear aligners and traditional braces tailored to bite and alignment.',
    to: '/services/orthodontics',
  },
  {
    label: 'General & Preventive Dentistry',
    description: 'Routine exams, gentle cleanings, fillings, root canal care, and family visits.',
    to: '/services/general-dentistry',
  },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'All Services', to: '/services' },
  { label: 'Patient Resources', to: '/patient-resources' },
  { label: 'Contact & Booking', to: '/contact' },
];

export const FOOTER_SERVICE_LINKS = [
  { label: 'Dental Implants', to: '/services/dental-implants' },
  { label: 'Cosmetic Dentistry', to: '/services/cosmetic-dentistry' },
  { label: 'Orthodontics', to: '/services/orthodontics' },
  { label: 'General & Preventive', to: '/services/general-dentistry' },
  { label: 'Teeth Whitening', to: '/services/cosmetic-dentistry#whitening' },
];
