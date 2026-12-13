import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hasValidationErrors,
  validateAppointmentField,
  validateAppointmentForm,
  type AppointmentFormValues,
} from './appointmentValidation';

const VALID_VALUES: AppointmentFormValues = {
  fullName: 'Elena Vance',
  email: 'elena.vance@example.com',
  phone: '+1 (555) 234-5678',
  preferredDate: '2026-12-20',
  preferredTime: 'Morning (08:30 to 12:00)',
  service: 'Dental Implants',
  message: 'Interested in an initial implant consultation.',
};

test('validateAppointmentForm accepts valid submission', () => {
  const errors = validateAppointmentForm(VALID_VALUES, '2026-12-13');
  assert.equal(hasValidationErrors(errors), false);
});

test('validateAppointmentForm catches missing required fields', () => {
  const errors = validateAppointmentForm(
    {
      fullName: '',
      email: '',
      phone: '',
      preferredDate: '',
      preferredTime: '',
      service: '',
      message: '',
    },
    '2026-12-13'
  );
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.preferredDate);
  assert.ok(errors.preferredTime);
  assert.ok(errors.service);
});

test('validateAppointmentForm rejects invalid email, short phone, and past date', () => {
  const errors = validateAppointmentForm(
    {
      ...VALID_VALUES,
      email: 'not-an-email',
      phone: '123',
      preferredDate: '2026-12-01',
    },
    '2026-12-13'
  );
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.preferredDate);
});

test('validateAppointmentField supports field-level blur and change checks', () => {
  assert.equal(
    validateAppointmentField('email', { ...VALID_VALUES, email: 'bad' }),
    'Please enter a valid email address (for example, name@example.com).'
  );
  assert.equal(validateAppointmentField('email', VALID_VALUES), undefined);
  assert.equal(
    validateAppointmentField('preferredDate', { ...VALID_VALUES, preferredDate: '2026-12-01' }, '2026-12-13'),
    'Please choose today or a future date.'
  );
});
