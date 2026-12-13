import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/shared/lib/cn';
import { Button } from '@/src/shared/ui/Button';
import { hasValidationErrors } from '../appointmentValidation';
import { APPOINTMENT_SERVICE_OPTIONS, APPOINTMENT_TIME_SLOTS } from '../contact.constants';
import { useAppointmentForm } from '../useAppointmentForm';

function getControlClassName(hasError: boolean, extraClasses?: string): string {
  return cn(
    'w-full h-11 px-3.5 rounded-[var(--radius-sm)] border text-[15px] text-foreground bg-surface/60 focus:bg-surface-elevated transition-colors duration-[var(--duration-fast)]',
    hasError ? 'border-error' : 'border-border-strong focus:border-accent',
    extraClasses
  );
}

export function AppointmentForm() {
  const {
    values,
    errors,
    todayIso,
    submittedSummary,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
    resetForm,
  } = useAppointmentForm();

  if (submittedSummary) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[var(--radius-md)] bg-surface-sage border border-accent/30 p-7 md:p-9 space-y-5"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-[24px] font-medium text-foreground">
              Appointment Request Prepared (Demo Preview)
            </h3>
            <p className="mt-2 text-[15.5px] leading-[1.65] text-foreground">
              Thank you, <span className="font-medium">{submittedSummary.fullName}</span>. Your
              request is captured locally for preview and is <strong>not yet confirmed</strong>{' '}
              until reviewed by clinic reception staff.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border-sage-strong text-[14.5px]">
          <div>
            <dt className="text-muted">Requested Service</dt>
            <dd className="font-medium text-foreground mt-0.5">{submittedSummary.service}</dd>
          </div>
          <div>
            <dt className="text-muted">Preferred Date &amp; Window</dt>
            <dd className="font-medium text-foreground mt-0.5 tabular-nums">
              {submittedSummary.preferredDate} · {submittedSummary.preferredTime}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Email</dt>
            <dd className="font-medium text-foreground mt-0.5">{submittedSummary.email}</dd>
          </div>
          <div>
            <dt className="text-muted">Telephone</dt>
            <dd className="font-medium text-foreground mt-0.5 tabular-nums">
              {submittedSummary.phone}
            </dd>
          </div>
        </dl>

        <div className="pt-2">
          <Button type="button" variant="outline" onClick={resetForm}>
            New Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-[var(--radius-md)] bg-surface-elevated border border-border p-6 md:p-9 space-y-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-[24px] font-medium text-foreground">
          Request a Consultation
        </h3>
        <span className="text-[13px] text-muted">* Required</span>
      </div>

      {hasValidationErrors(errors) && (
        <div
          role="alert"
          className="rounded-[var(--radius-sm)] bg-error-bg border border-error/30 px-4 py-3 text-[14px] text-error flex items-center gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Please review the highlighted fields before submitting.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="appt-fullName" className="block text-[14px] font-medium text-foreground mb-1.5">
            Full Name *
          </label>
          <input
            id="appt-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => handleFieldChange('fullName', event.target.value)}
            onBlur={() => handleFieldBlur('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-fullName' : undefined}
            className={getControlClassName(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p id="err-fullName" className="mt-1.5 text-[13px] text-error">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="appt-email" className="block text-[14px] font-medium text-foreground mb-1.5">
            Email Address *
          </label>
          <input
            id="appt-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={values.email}
            onChange={(event) => handleFieldChange('email', event.target.value)}
            onBlur={() => handleFieldBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            className={getControlClassName(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="err-email" className="mt-1.5 text-[13px] text-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="appt-phone" className="block text-[14px] font-medium text-foreground mb-1.5">
            Phone Number *
          </label>
          <input
            id="appt-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+1 (555) 014-8920"
            value={values.phone}
            onChange={(event) => handleFieldChange('phone', event.target.value)}
            onBlur={() => handleFieldBlur('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            className={getControlClassName(Boolean(errors.phone), 'tabular-nums')}
          />
          {errors.phone && (
            <p id="err-phone" className="mt-1.5 text-[13px] text-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="appt-service" className="block text-[14px] font-medium text-foreground mb-1.5">
            Dental Service *
          </label>
          <select
            id="appt-service"
            name="service"
            value={values.service}
            onChange={(event) => handleFieldChange('service', event.target.value)}
            onBlur={() => handleFieldBlur('service')}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'err-service' : undefined}
            className={getControlClassName(Boolean(errors.service))}
          >
            <option value="">Select a service...</option>
            {APPOINTMENT_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="err-service" className="mt-1.5 text-[13px] text-error">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="appt-date" className="block text-[14px] font-medium text-foreground mb-1.5">
            Preferred Date *
          </label>
          <input
            id="appt-date"
            name="preferredDate"
            type="date"
            min={todayIso}
            value={values.preferredDate}
            onChange={(event) => handleFieldChange('preferredDate', event.target.value)}
            onBlur={() => handleFieldBlur('preferredDate')}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? 'err-date' : undefined}
            className={getControlClassName(Boolean(errors.preferredDate), 'tabular-nums')}
          />
          {errors.preferredDate && (
            <p id="err-date" className="mt-1.5 text-[13px] text-error">
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="appt-time" className="block text-[14px] font-medium text-foreground mb-1.5">
            Preferred Time *
          </label>
          <select
            id="appt-time"
            name="preferredTime"
            value={values.preferredTime}
            onChange={(event) => handleFieldChange('preferredTime', event.target.value)}
            onBlur={() => handleFieldBlur('preferredTime')}
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={errors.preferredTime ? 'err-time' : undefined}
            className={getControlClassName(Boolean(errors.preferredTime))}
          >
            <option value="">Select a time window...</option>
            {APPOINTMENT_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p id="err-time" className="mt-1.5 text-[13px] text-error">
              {errors.preferredTime}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="appt-message" className="block text-[14px] font-medium text-foreground mb-1.5">
          Notes or Questions (Optional)
        </label>
        <textarea
          id="appt-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(event) => handleFieldChange('message', event.target.value)}
          placeholder="Symptoms, dental goals, or comfort preferences"
          className="w-full p-3.5 rounded-[var(--radius-sm)] border border-border-strong focus:border-accent text-[15px] text-foreground bg-surface/60 focus:bg-surface-elevated transition-colors duration-[var(--duration-fast)]"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-[13px] text-muted">
          Subject to clinic confirmation and suite availability.
        </p>
        <Button type="submit" variant="primary" size="lg">
          Request Appointment
        </Button>
      </div>
    </form>
  );
}
