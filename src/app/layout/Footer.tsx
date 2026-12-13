import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/data/clinic';
import { FOOTER_QUICK_LINKS, FOOTER_SERVICE_LINKS } from '@/src/data/navigation';
import { BrandMark } from '@/src/shared/ui/BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-footer text-foreground-inverse border-t border-border-footer">
      <div className="container-studio py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <BrandMark tone="light" />
              <span className="font-display text-[21px] font-medium tracking-[-0.02em]">
                {CLINIC_CONFIG.brandName}
              </span>
            </Link>
            <p className="text-[15px] leading-[1.65] text-muted-inverse max-w-sm">
              {CLINIC_CONFIG.tagline}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5 text-[13.5px] text-muted-inverse">
              {CLINIC_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-warm transition-colors underline underline-offset-4 decoration-border-footer-subtle"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold tracking-[0.05em] uppercase text-accent-warm mb-4">
              Clinic
            </h3>
            <ul className="space-y-2.5 text-[14.5px]">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-inverse hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold tracking-[0.05em] uppercase text-accent-warm mb-4">
              Dental Services
            </h3>
            <ul className="space-y-2.5 text-[14.5px]">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-inverse hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-[13px] font-semibold tracking-[0.05em] uppercase text-accent-warm mb-4">
                Contact Details
              </h3>
              <ul className="space-y-3 text-[14.5px] text-muted-inverse">
                <li>
                  <a
                    href={CLINIC_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-accent-warm shrink-0" />
                    <span>{CLINIC_CONFIG.contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_CONFIG.contact.emailHref}
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-accent-warm shrink-0" />
                    <span>{CLINIC_CONFIG.contact.emailDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4 text-accent-warm shrink-0" />
                    <span>Message via WhatsApp</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-muted-inverse">
                  <MapPin className="w-4 h-4 text-accent-warm shrink-0 mt-1" />
                  <span>
                    {CLINIC_CONFIG.contact.addressLine1}
                    <br />
                    {CLINIC_CONFIG.contact.addressLine2}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[12.5px] font-semibold tracking-[0.04em] uppercase text-accent-warm mb-2">
                Studio Hours (Editable)
              </h4>
              <dl className="grid grid-cols-2 gap-y-1 text-[13.5px] text-muted-inverse tabular-nums">
                <dt>Mon to Thu</dt>
                <dd className="text-right">08:30 to 18:00</dd>
                <dt>Friday</dt>
                <dd className="text-right">08:30 to 16:30</dd>
                <dt>Saturday</dt>
                <dd className="text-right">09:00 to 14:00</dd>
                <dt>Sunday</dt>
                <dd className="text-right">Closed</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-border-footer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13.5px] text-subtle-inverse">
          <p>
            © {year} {CLINIC_CONFIG.brandName}. Sample clinic template; customize practice details before launch.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
