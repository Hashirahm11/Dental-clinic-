import type { PropsWithChildren } from 'react';
import { BackToTop } from './BackToTop';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollToTopOnRoute } from './ScrollToTopOnRoute';

export interface SiteLayoutProps extends PropsWithChildren {}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <>
      <ScrollToTopOnRoute />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="min-h-dvh flex flex-col bg-surface text-foreground">
        <Header />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
}
