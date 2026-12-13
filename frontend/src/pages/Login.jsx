import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import Field, { Input } from '../components/form/Field.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import Modal from '../components/ui/Modal.jsx';
import AuthAside from '../components/auth/AuthAside.jsx';
import AccountTypeToggle from '../components/auth/AccountTypeToggle.jsx';
import authStyles from '../components/auth/auth.module.css';
import useForm from '../hooks/useForm.js';
import { rules } from '../utils/validation.js';
import { useAuth, dashboardPath } from '../context/AuthContext.jsx';

// Only allow redirects inside this site
export const safeNext = (value) => (value && value.startsWith('/') && !value.startsWith('//') ? value : '');

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const [role, setRole] = useState(params.get('as') === 'professional' ? 'professional' : 'customer');
  const [forgotOpen, setForgotOpen] = useState(false);

  const form = useForm({ identifier: '', password: '' }, { identifier: rules.identifier, password: rules.required });
  const { values, errors, onChange } = form;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.runValidation()) return;
    form.setSubmitting(true);
    try {
      const user = await login({ ...values, role });
      navigate(next || dashboardPath(user), { replace: true });
    } catch (err) {
      form.applyServerError(err);
    } finally {
      form.setSubmitting(false);
    }
  };

  const keepNext = next ? `?next=${encodeURIComponent(next)}` : '';

  return (
    <div className="container page">
      <PageHeader size="md" eyebrow="Nice to see you again" title="Welcome back." lead="Log in to pick up where you left off." />

      <div className="split">
        <section className="card card-pad">
          <h2 className={`card-title ${authStyles.cardTitle}`}>Log in to Home-Work</h2>

          <InfoBox title="Good to know">
            Choose your account type, then log in with the email or phone number you signed up with.
          </InfoBox>

          <form onSubmit={submit} noValidate>
            <AccountTypeToggle value={role} onChange={setRole} />

            <Alert>{form.formError}</Alert>

            <Field label="Email or phone number" required error={errors.identifier}>
              <Input
                name="identifier"
                value={values.identifier}
                onChange={onChange}
                placeholder="you@example.com or 03XX XXXXXXX"
                autoComplete="username"
              />
            </Field>

            <Field label="Password" required error={errors.password}>
              <Input
                type="password"
                name="password"
                value={values.password}
                onChange={onChange}
                placeholder="Your password"
                autoComplete="current-password"
              />
            </Field>

            <button type="button" className={authStyles.textLink} onClick={() => setForgotOpen(true)}>
              Forgot your password?
            </button>

            <div style={{ marginTop: 32 }}>
              <Button type="submit" loading={form.submitting}>
                Log In
              </Button>
            </div>
          </form>

          <div className={authStyles.links}>
            <Link to={`/signup${keepNext}`} className={authStyles.textLink}>
              New here? Create a customer account
            </Link>
            <Link to="/join" className={authStyles.textLink}>
              Offer a service? Join as a professional
            </Link>
          </div>
        </section>

        <AuthAside />
      </div>

      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Forgot your password?"
        actions={
          <Button size="sm" onClick={() => setForgotOpen(false)}>
            Back to Log in
          </Button>
        }
      >
        Password reset by email or SMS is not switched on yet. Please contact the Home-Work team with the email or
        phone number on your account and we will help you get back in.
      </Modal>
    </div>
  );
}
