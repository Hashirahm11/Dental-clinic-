export interface AppointmentFormValues {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  message: string;
}

export type AppointmentField = keyof AppointmentFormValues;
export type AppointmentFormErrors = Partial<Record<AppointmentField, string>>;

const MIN_NAME_LENGTH = 2;
const MIN_PHONE_DIGITS = 7;
const MAX_PHONE_DIGITS = 15;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAppointmentField(
  field: AppointmentField,
  values: AppointmentFormValues,
  todayIso?: string
): string | undefined {
  switch (field) {
    case 'fullName': {
      const trimmedName = values.fullName.trim();
      if (!trimmedName) return 'Please enter your full name.';
      if (trimmedName.length < MIN_NAME_LENGTH) return 'Name must be at least 2 characters.';
      return undefined;
    }
    case 'email': {
      const trimmedEmail = values.email.trim();
      if (!trimmedEmail) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmedEmail)) {
        return 'Please enter a valid email address (for example, name@example.com).';
      }
      return undefined;
    }
    case 'phone': {
      const trimmedPhone = values.phone.trim();
      const digitsOnly = trimmedPhone.replace(/\D/g, '');
      if (!trimmedPhone) return 'Please enter a contact telephone number.';
      if (digitsOnly.length < MIN_PHONE_DIGITS || digitsOnly.length > MAX_PHONE_DIGITS) {
        return 'Please enter a valid telephone number (7 to 15 digits).';
      }
      return undefined;
    }
    case 'preferredDate': {
      if (!values.preferredDate.trim()) return 'Please select a preferred appointment date.';
      if (todayIso && values.preferredDate < todayIso) {
        return 'Please choose today or a future date.';
      }
      return undefined;
    }
    case 'preferredTime': {
      if (!values.preferredTime.trim()) return 'Please select a preferred time window.';
      return undefined;
    }
    case 'service': {
      if (!values.service.trim()) return 'Please select the dental service you are inquiring about.';
      return undefined;
    }
    case 'message':
      return undefined;
  }
}

const VALIDATED_FIELDS: AppointmentField[] = [
  'fullName',
  'email',
  'phone',
  'preferredDate',
  'preferredTime',
  'service',
];

export function validateAppointmentForm(
  values: AppointmentFormValues,
  todayIso?: string
): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};

  for (const field of VALIDATED_FIELDS) {
    const errorMessage = validateAppointmentField(field, values, todayIso);
    if (errorMessage) {
      errors[field] = errorMessage;
    }
  }

  return errors;
}

export function hasValidationErrors(errors: AppointmentFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
