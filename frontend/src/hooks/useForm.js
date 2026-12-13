import { useState } from 'react';
import { validate } from '../utils/validation.js';

// Keeps form values and errors together. Errors clear as soon as a field changes.
export default function useForm(initialValues, schema) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
    setFormError('');
  };

  const onChange = (e) => setField(e.target.name, e.target.value);

  const runValidation = () => {
    const found = validate(values, schema);
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  // Shows backend errors (for example "email already exists") next to the right field
  const applyServerError = (err) => {
    if (err?.errors && Object.keys(err.errors).length) setErrors((prev) => ({ ...prev, ...err.errors }));
    setFormError(err?.message || 'Something went wrong.');
  };

  return {
    values,
    setValues,
    errors,
    setField,
    onChange,
    runValidation,
    applyServerError,
    formError,
    setFormError,
    submitting,
    setSubmitting,
  };
}
