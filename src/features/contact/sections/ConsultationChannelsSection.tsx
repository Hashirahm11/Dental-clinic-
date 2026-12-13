import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/data/clinic';
import { cn } from '@/src/shared/lib/cn';
import { AppointmentForm } from '../components/AppointmentForm';

export function ConsultationChannelsSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7">
          <AppointmentForm />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[var(--radius-md)] bg-surface-elevated border border-border p-7 space-y-5">
            <div>
              <p className="text-[13px] font-medium text-accent">Editable Clinic Details</p>
              <h2 className="font-display text-[24px] font-medium text-foreground mt-1">
                Direct Contact Channels
              </h2>
            </div>

            <ul className="space-y-4 text-[15px]">
              <li className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] text-muted">Clinic Telephone</p>
                  <a
                    href={CLINIC_CONFIG.contact.phoneHref}
                    className="font-medium text-foreground hover:text-accent tabular-nums"
                  >
                    {CLINIC_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] text-muted">Email Address</p>
                  <a
                    href={CLINIC_CONFIG.contact.emailHref}
                    className="font-medium text-foreground hover:text-accent break-all"
                  >
                    {CLINIC_CONFIG.contact.emailDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] text-muted">WhatsApp Patient Desk</p>
                  <a
                    href={CLINIC_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent hover:underline tabular-nums"
                  >
                    {CLINIC_CONFIG.contact.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] text-muted">Studio Address (Editable)</p>
                  <p className="font-medium text-foreground">
                    {CLINIC_CONFIG.contact.addressLine1}
                    <br />
                    {CLINIC_CONFIG.contact.addressLine2}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-[var(--radius-md)] bg-surface-elevated border border-border p-7">
            <div className="flex items-center gap-2.5 mb-4">
              <Clock className="w-5 h-5 text-accent" />
              <h2 className="font-display text-[22px] font-medium text-foreground">Opening Hours</h2>
            </div>
            <dl className="divide-y divide-border-subtle text-[14.5px] tabular-nums">
              {CLINIC_CONFIG.openingHours.map((row) => (
                <div key={row.day} className="py-2.5 flex items-center justify-between">
                  <dt className="text-muted">{row.day}</dt>
                  <dd className={cn('font-medium', row.isClosed ? 'text-muted-subtle' : 'text-foreground')}>
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
