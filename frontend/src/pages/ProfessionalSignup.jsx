import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import Field, { FieldRow, Input, Select, Textarea } from '../components/form/Field.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import Modal from '../components/ui/Modal.jsx';
import AuthAside from '../components/auth/AuthAside.jsx';
import authStyles from '../components/auth/auth.module.css';
import useForm from '../hooks/useForm.js';
import { rules, normalizePhone } from '../utils/validation.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useMeta } from '../context/MetaContext.jsx';

const EXPERIENCE = Array.from({ length: 31 }, (_, i) => ({
  value: String(i),
  label: i === 0 ? 'Less than 1 year' : `${i} year${i === 1 ? '' : 's'}`,
}));

export default function ProfessionalSignup() {
  const { registerProfessional } = useAuth();
  const { services, areas } = useMeta();
  const navigate = useNavigate();
  const [done, setDone] = useState(false);

  const form = useForm(
    {
      name: '',
      phone: '',
      email: '',
      password: '',
      service: '',
      experienceYears: '',
      area: '',
      hourlyRate: '',
      dailyRate: '',
      bio: '',
    },
    {
      name: rules.name,
      phone: rules.phone,
      email: rules.email,
      password: rules.password,
      service: rules.required,
      experienceYears: rules.required,
      area: rules.required,
      hourlyRate: rules.number(100, 100000, 'an hourly rate'),
      dailyRate: rules.number(500, 500000, 'a daily rate'),
      bio: rules.length(20, 600),
    }
  );
  const { values, errors, onChange } = form;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.runValidation()) return;
    form.setSubmitting(true);
    try {
      await registerProfessional({
        ...values,
        phone: normalizePhone(values.phone),
        experienceYears: Number(values.experienceYears),
        hourlyRate: Number(values.hourlyRate),
        dailyRate: Number(values.dailyRate),
      });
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
        eyebrow="Good skills deserve good opportunities"
        title="Let your work speak."
        lead="Create your professional profile and connect with customers across Lahore."
      />

      <div className="split">
        <section className="card card-pad">
          <h2 className={`card-title ${authStyles.cardTitle}`}>Build your professional profile</h2>

          <InfoBox title="Good to know">
            Your profile goes live as soon as you create it. The Verified badge is added after the Home-Work team
            checks your details.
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

            <FieldRow>
              <Field label="Service category" required error={errors.service}>
                <Select
                  name="service"
                  value={values.service}
                  onChange={onChange}
                  placeholder="Choose your service"
                  options={services.map((s) => ({ value: s.slug, label: s.name }))}
                />
              </Field>
              <Field label="Experience" required error={errors.experienceYears}>
                <Select
                  name="experienceYears"
                  value={values.experienceYears}
                  onChange={onChange}
                  placeholder="Years of experience"
                  options={EXPERIENCE}
                />
              </Field>
            </FieldRow>

            <Field label="Service area" required error={errors.area}>
              <Select
                name="area"
                value={values.area}
                onChange={onChange}
                placeholder="Choose your Lahore service area"
                options={areas.map((a) => ({ value: a, label: `${a}, Lahore` }))}
              />
            </Field>

            <FieldRow>
              <Field label="Hourly rate (PKR)" required error={errors.hourlyRate}>
                <Input
                  name="hourlyRate"
                  type="number"
                  inputMode="numeric"
                  min="100"
                  step="50"
                  value={values.hourlyRate}
                  onChange={onChange}
                  placeholder="e.g. PKR 800"
                />
              </Field>
              <Field label="Daily rate (PKR)" required error={errors.dailyRate}>
                <Input
                  name="dailyRate"
                  type="number"
                  inputMode="numeric"
                  min="500"
                  step="100"
                  value={values.dailyRate}
                  onChange={onChange}
                  placeholder="e.g. PKR 5,500"
                />
              </Field>
            </FieldRow>

            <Field label="Short bio / skills" required error={errors.bio}>
              <Textarea
                name="bio"
                value={values.bio}
                onChange={onChange}
                placeholder="Tell customers about your work"
                maxLength={600}
                rows={4}
              />
            </Field>

            <p className={authStyles.formNote}>
              Customers will see your name, service, area, experience and rates. Your phone number is shared only
              after you accept a booking.
            </p>

            <Button type="submit" loading={form.submitting}>
              Create Professional Profile
            </Button>
          </form>

          <div className={authStyles.links}>
            <Link to="/login?as=professional" className={authStyles.textLink}>
              Already have an account? Log in
            </Link>
          </div>
        </section>

        <AuthAside
          title="A place for your skills."
          text="Connect with households across Lahore and turn great work into lasting relationships."
          items={['Set your own rates', 'Choose the jobs that fit', 'Build your local reputation']}
        />
      </div>

      <Modal
        open={done}
        success
        title="Your profile is ready."
        onClose={() => navigate('/pro/dashboard')}
        actions={
          <Button size="sm" onClick={() => navigate('/pro/dashboard', { replace: true })}>
            View professional dashboard
          </Button>
        }
      >
        Customers can now find you and send booking requests. Manage your requests and availability from your
        dashboard.
      </Modal>
    </div>
  );
}
