import { Mail, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/data/clinic';
import type { StudioImage } from '@/src/data/images';
import { Button } from './Button';
import { StudioImageFrame } from './StudioImageFrame';

export interface AppointmentBannerProps {
  kicker?: string;
  title: string;
  description: string;
  buttonLabel?: string;
  image: StudioImage;
}

export function AppointmentBanner({
  kicker = 'Plan Your Visit',
  title,
  description,
  buttonLabel = 'Book Appointment',
  image,
}: AppointmentBannerProps) {
  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container-studio">
        <div className="rounded-[var(--radius-xl)] bg-accent text-white overflow-hidden border border-accent-strong grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-[13px] font-medium tracking-[0.04em] text-accent-warm mb-3">
              {kicker}
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] leading-[1.16] tracking-[-0.02em] font-medium text-white">
              {title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-muted-inverse max-w-xl">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button to="/contact" variant="champagne" size="lg">
                {buttonLabel}
              </Button>
              <a
                href={CLINIC_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-[14.5px] font-medium text-white hover:text-accent-warm transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-accent-warm" />
                <span>{CLINIC_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-7 pt-6 border-t border-border-footer-subtle flex flex-wrap gap-6 text-[13.5px] text-muted-inverse">
              <a
                href={CLINIC_CONFIG.contact.emailHref}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-accent-warm" />
                <span>{CLINIC_CONFIG.contact.emailDisplay}</span>
              </a>
              <a
                href={CLINIC_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-accent-warm" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <StudioImageFrame
              image={image}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
              className="rounded-none border-0 lg:h-full lg:min-h-[260px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
