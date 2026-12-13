import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import Field, { FieldRow, Input, Select } from '../components/form/Field.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import Modal from '../components/ui/Modal.jsx';
import AuthAside from '../components/auth/AuthAside.jsx';
import authStyles from '../components/auth/auth.module.css';
import useForm from '../hooks/useForm.js';
import { rules, normalizePhone } from '../utils/validation.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useMeta } from '../context/MetaContext.jsx';
import { safeNext } from './Login.jsx';

export default function CustomerSignup() {
  const { registerCustomer } = useAuth();
  const { areas } = useMeta();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const [done, setDone] = useState(false);

  const form = useForm(
    { name: '', phone: '', email: '', password: '', area: '' },
    { name: rules.name, phone: rules.phone, email: rules.email, password: rules.password, area: rules.required }
  );
  const { values, errors, onChange } = form;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.runValidation()) return;
    form.setSubmitting(true);
    try {
      await registerCustomer({ ...values, phone: normalizePhone(values.phone) });
      setDone(true);
    } catch (err) {
      form.applyServerError(err);
    } finally {
      form.setSubmitting(false);
    }
  };

  return (
    <div className="container page">
      <PageHeader size="md"
        eyebrow="Let’s make home life easier"
        title="A little help starts here."
        lead="Create your customer account to find and book trusted local help."
      />

      <div className="split">
        <section className="card card-pad">
          <h2 className={`card-title ${authStyles.cardTitle}`}>Create a customer account</h2>

          <InfoBox title="Good to know">
            Your phone number and address are only shared with a professional after they accept your booking.
          </InfoBox>

          <form onSubmit={submit} noValidate>
            <Alert>{form.formError}</Alert>

            <FieldRow>
              <Field label="Full name" required error={errors.name}>
                <Input name="name" value={values.name} onChange={onChange} placeholder="Your full name" autoComplete="name" />
              </Field>
              <Field label="Phone number" required error={errors.phone}>
                <Input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={values.phone}
                  onChange={onChange}
                  placeholder="03XX XXXXXXX"
                  autoComplete="tel"
                />
              </Field>
            </FieldRow>

            <FieldRow>
              <Field label="Email" required error={errors.email}>
                <Input
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </Field>
              <Field label="Password" required error={errors.password}>
                <Input
                  name="password"
                  type="password"
                  value={values.password}
                  onChange={onChange}
                  placeholder="Choose a password"
                  autoComplete="new-password"
                />
              </Field>
            </FieldRow>

            <Field label="Location" required error={errors.area}>
              <Select
                name="area"
                value={values.area}
                onChange={onChange}
                placeholder="Choose your neighborhood"
                options={areas.map((a) => ({ value: a, label: `${a}, Lahore` }))}
              />
            </Field>

            <p className={authStyles.formNote}>Use at least 8 characters with a letter and a number for your password.</p>

            <Button type="submit" loading={form.submitting}>
              Create Customer Account
            </Button>
          </form>

          <div className={authStyles.links}>
            <Link to={`/login${next ? `?next=${encodeURIComponent(next)}` : ''}`} className={authStyles.textLink}>
              Already have an account? Log in
            </Link>
          </div>
        </section>

        <AuthAside />
      </div>

      <Modal
        open={done}
        success
        title="You’re ready to go."
        onClose={() => navigate(next || '/dashboard')}
        actions={
          <Button size="sm" onClick={() => navigate(next || '/dashboard', { replace: true })}>
            {next ? 'Continue to booking' : 'View my dashboard'}
          </Button>
        }
      >
        Your customer account is ready. You can now book trusted local help and track every visit from your
        dashboard.
      </Modal>
    </div>
  );
}
