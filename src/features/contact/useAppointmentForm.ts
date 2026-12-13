import { useState, type FormEvent } from 'react';
import {
  hasValidationErrors,
  validateAppointmentField,
  validateAppointmentForm,
  type AppointmentField,
  type AppointmentFormErrors,
  type AppointmentFormValues,
} from './appointmentValidation';

const INITIAL_VALUES: AppointmentFormValues = {
  fullName: '',
  email: '',
  phone: '',
  preferredDate: '',
  preferredTime: '',
  service: '',
  message: '',
};

type TouchedFields = Partial<Record<AppointmentField, boolean>>;

export function useAppointmentForm() {
  const [values, setValues] = useState<AppointmentFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<AppointmentFormValues | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  function handleFieldChange<K extends AppointmentField>(
    field: K,
    value: AppointmentFormValues[K]
  ) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field] || hasSubmitted || errors[field]) {
      const nextError = validateAppointmentField(field, nextValues, todayIso);
      setErrors((prev) => {
        const next = { ...prev };
        if (nextError) {
          next[field] = nextError;
        } else {
          delete next[field];
        }
        return next;
      });
    }
  }

  function handleFieldBlur(field: AppointmentField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateAppointmentField(field, values, todayIso);
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) {
        next[field] = fieldError;
      } else {
        delete next[field];
      }
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmitted(true);
    const validationErrors = validateAppointmentForm(values, todayIso);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setSubmittedSummary(null);
      return;
    }

    setErrors({});
    setSubmittedSummary(values);
  }

  function resetForm() {
    setSubmittedSummary(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setHasSubmitted(false);
  }

  return {
    values,
    errors,
    todayIso,
    submittedSummary,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
    resetForm,
  };
}
