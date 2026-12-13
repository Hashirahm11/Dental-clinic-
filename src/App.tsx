import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteLayout } from '@/src/app/layout/SiteLayout';
import { RouteErrorBoundary } from '@/src/shared/ui/RouteErrorBoundary';

const Home = lazy(() => import('@/src/pages/Home'));
const About = lazy(() => import('@/src/pages/About'));
const Services = lazy(() => import('@/src/pages/Services'));
const DentalImplants = lazy(() => import('@/src/pages/DentalImplants'));
const CosmeticDentistry = lazy(() => import('@/src/pages/CosmeticDentistry'));
const Orthodontics = lazy(() => import('@/src/pages/Orthodontics'));
const GeneralDentistry = lazy(() => import('@/src/pages/GeneralDentistry'));
const PatientResources = lazy(() => import('@/src/pages/PatientResources'));
const Contact = lazy(() => import('@/src/pages/Contact'));
const PrivacyPolicy = lazy(() => import('@/src/pages/PrivacyPolicy'));
const Terms = lazy(() => import('@/src/pages/Terms'));

function RouteLoadingFallback() {
  return (
    <div className="container-studio py-20" aria-busy="true" aria-label="Loading page">
      <div className="h-8 w-48 rounded-[var(--radius-sm)] bg-border/60 animate-pulse" />
      <div className="mt-4 h-12 w-full max-w-xl rounded-[var(--radius-sm)] bg-border/50 animate-pulse" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout>
        <RouteErrorBoundary>
          <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/dental-implants" element={<DentalImplants />} />
            <Route path="/services/cosmetic-dentistry" element={<CosmeticDentistry />} />
            <Route path="/services/orthodontics" element={<Orthodontics />} />
            <Route path="/services/general-dentistry" element={<GeneralDentistry />} />
            <Route path="/patient-resources" element={<PatientResources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </SiteLayout>
    </BrowserRouter>
  );
}
