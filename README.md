# Aurelia Dental Studio — Dental Clinic Website

A modern, frontend-only React + TypeScript + Vite website designed for a contemporary dental practice. Features 9 complete content-rich pages, responsive navigation with an accessible services dropdown, interactive FAQs, aftercare topic switchers, client-side appointment request validation, and local verified photography.

---

## Quick Start

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000` (configured in `package.json`).

### Production Build

```bash
npm run build
npm run preview
```

### Type Check & Unit Tests

```bash
npm run lint
npx --yes tsx --test src/utils/appointmentValidation.test.ts
```

---

## Project Architecture

```text
├── public/
│   ├── favicon.svg              # Custom geometric dental mark favicon
│   └── images/
│       ├── hero/                # Distinct hero photography per page
│       ├── clinic/              # Treatment suites & clinical rooms
│       ├── services/            # Treatment-specific photography
│       ├── team/                # Clinician portraits
│       ├── patients/            # Patient portraits & visits
│       └── technology/          # CBCT, digital charting, & radiography
├── src/
│   ├── assets/images/           # Editorial studio & consultation photography
│   ├── components/              # Reusable UI components (Header, Footer, AppointmentForm, etc.)
│   ├── data/
│   │   ├── clinic.ts            # Central clinic configuration (name, contact, hours, team, values)
│   │   ├── images.ts            # Central image registry & descriptive alt text
│   │   ├── navigation.ts        # Header, dropdown, and footer links
│   │   ├── resources.ts         # First visit, aftercare guides, searchable FAQs, billing notes
│   │   └── services.ts          # Service directory, featured treatments, & dedicated page FAQs
│   ├── pages/                   # All 9 core pages + Privacy Policy & Terms templates
│   ├── styles/                  # CSS variables, typography, global & responsive styles
│   ├── utils/                   # Pure form validation & FAQ search/filter logic + tests
│   ├── App.tsx                  # React Router routes
│   └── main.tsx                 # Application entry point
└── README.md
```

---

## Customizing Clinic Details

1. **Clinic Name, Phone, Email, Address, & Hours**  
   Edit `src/data/clinic.ts`:
   - `CLINIC_CONFIG.brandName` and `CLINIC_CONFIG.tagline`
   - `CLINIC_CONFIG.contact` (`phoneDisplay`, `phoneHref`, `emailDisplay`, `emailHref`, `whatsappHref`, `addressLine1`, `addressLine2`, `directionsNote`)
   - `CLINIC_CONFIG.openingHours` (weekly studio schedule)
   - `CLINIC_CONFIG.team` (dentist names, roles, specialties, bios, and portrait references)

2. **Logo & Favicon**  
   - Update `src/components/BrandMark.tsx` for the header/footer emblem.
   - Update `public/favicon.svg` for browser tab icons.

3. **Services & FAQs**  
   - Edit `src/data/services.ts` to customize treatment lists, descriptions, and page-specific FAQs.
   - Edit `src/data/resources.ts` to customize patient preparation checklists, aftercare guides, payment/insurance policies, and the clinical disclaimer.

4. **Photography**  
   - Place replacement photos in `public/images/` and update paths/alt text in `src/data/images.ts`.

5. **Appointment Form Integration**  
   - The appointment form (`src/components/AppointmentForm.tsx`) is frontend-only and validates required fields client-side, displaying a demo request summary clearly noting that clinic confirmation is required. To connect a live backend, CRM, or scheduling webhook, submit `values` inside `handleSubmit` in `src/components/AppointmentForm.tsx`.

---

## Image Sources & Licensing Reference

All external photographs stored under `public/images/` are sourced from open-licensed libraries (Wikimedia Commons and Openverse / Flickr Creative Commons / Public Domain) alongside bespoke studio photography in `src/assets/images/`:

| Asset Path | Subject | Source & License |
| --- | --- | --- |
| `/images/hero/about-hero.jpg` | Modern clinic interior design | Wikimedia Commons (`CC BY 4.0`) |
| `/images/hero/services-hero.jpg` | SYNCA CJ-Optik microscope & LED suite | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/hero/implants-hero.jpg` | Modern dental chair & operatory | Wikimedia Commons (`CC BY 4.0`) |
| `/images/hero/orthodontics-hero.jpg` | White Space Orthodontics interior | Flickr / Openverse (`CC BY 2.0`) |
| `/images/hero/general-hero.jpg` | Child receiving dental checkup | Wikimedia Commons (`CC BY 2.0`) |
| `/images/hero/resources-hero.jpg` | Modern sunlit dental treatment room | Wikimedia Commons (`CC BY-SA 3.0`) |
| `/images/hero/contact-hero.jpg` | Dental surgery suite | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/clinic/surgery-suite.jpg` | Garden-facing dental suite | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/clinic/treatment-suite-2.jpg` | Consultation & treatment suite | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/clinic/clinical-workstation.jpg` | Clinical dental instruments | Wikimedia Commons (`CC BY 2.0`) |
| `/images/clinic/treatment-suite-1.jpg` | Ergonomic dental chair | Wikimedia Commons (`CC BY-SA 3.0`) |
| `/images/clinic/waiting-gallery.jpg` | Contemporary clinical bays | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/clinic/operatory-light.jpg` | Dental studio operatory | Wikimedia Commons (`Public Domain`) |
| `/images/clinic/ortho-studio.jpg` | Dental studio treatment bay | Wikimedia Commons (`Public Domain`) |
| `/images/services/dental-implants.jpg` | Bridge on dental implants model | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/services/implant-prosthetic.jpg` | Dental implant components | Flickr / Openverse (`CC BY-SA 2.0`) |
| `/images/services/whitening-room.jpg` | Teeth whitening procedure room | Flickr / Openverse (`CC0`) |
| `/images/services/whitening-shade.jpg` | Porcelain tooth shade guide | Wikimedia Commons (`CC BY-SA 3.0`) |
| `/images/services/porcelain-veneers.jpg` | Clinical shade guide tabs | Wikimedia Commons (`CC BY-SA 3.0`) |
| `/images/services/composite-bonding.jpg` | Light-curing dental procedure | Flickr / Openverse (`CC BY 2.0`) |
| `/images/services/aligner-tray.jpg` | Clear orthodontic aligner trays | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/services/clear-aligners.jpg` | Clear aligner placement | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/services/dental-braces.jpg` | Patient wearing orthodontic braces | Wikimedia Commons (`CC BY 2.0`) |
| `/images/services/dental-crowns.jpg` | Dental crown ceramic technician | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/services/root-canal.jpg` | Endodontic dental microscope | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/services/teeth-cleaning.jpg` | Dental polishing prophylaxis cup | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/services/preventive-hygiene.jpg` | Preventive dental flossing care | Wikimedia Commons (`CC BY 2.5`) |
| `/images/services/pediatric-care.jpg` | First pediatric dental visit | Wikimedia Commons (`CC BY-SA 3.0`) |
| `/images/services/gum-care.jpg` | Oral hygiene brushes | Flickr / Openverse (`CC BY 2.0`) |
| `/images/team/dentist-lead-1.jpg` | Dentist beside clinic microscope | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/team/dentist-lead-2.jpg` | Senior clinician portrait | Wikimedia Commons (`CC BY-SA 3.0`) |
| `/images/team/dentist-consultation.jpg` | Dentist patient consultation | Flickr / Openverse (`CC BY 2.0`) |
| `/images/patients/patient-smile-1.jpg` | Smiling patient portrait | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/patients/patient-smile-2.jpg` | Adult smiling studio portrait | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/patients/patient-smile-3.jpg` | Patients smiling naturally | Wikimedia Commons (`CC BY-SA 2.0`) |
| `/images/patients/patient-smile-4.jpg` | Smiling portrait in daylight | Flickr / Openverse (`CC BY 2.0`) |
| `/images/patients/patient-braces.jpg` | Smiling teen with braces | Wikimedia Commons (`CC BY 2.0`) |
| `/images/patients/patient-visit.jpg` | Patient consultation visit | Flickr / Openverse (`CC BY-SA 2.0`) |
| `/images/technology/digital-charting.jpg` | Digital charting & radiographs | Wikimedia Commons (`CC BY 4.0`) |
| `/images/technology/cbct-scanner.jpg` | 3D Cone Beam CT imaging unit | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/technology/digital-xray-unit.jpg` | 3D digital panoramic X-ray unit | Wikimedia Commons (`CC BY-SA 4.0`) |
| `/images/technology/panoramic-xray.jpg` | Panoramic dental radiograph | Wikimedia Commons (`CC0`) |
| `/src/assets/images/*` | Studio consultation, lounge, clinician & implant editorial photography | Generated bespoke studio assets |
