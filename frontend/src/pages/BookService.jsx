import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import Field, { FieldRow, Input, Select, Textarea } from '../components/form/Field.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import Modal from '../components/ui/Modal.jsx';
import Loader from '../components/ui/Loader.jsx';
import BookingAside from '../components/booking/BookingAside.jsx';
import NotFound from './NotFound.jsx';
import styles from '../components/booking/booking.module.css';
import authStyles from '../components/auth/auth.module.css';
import useForm from '../hooks/useForm.js';
import { rules } from '../utils/validation.js';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useMeta } from '../context/MetaContext.jsx';
import { formatDate, formatPKR, todayISO } from '../utils/format.js';

const DRAFT_KEY = 'hw_booking_draft';
const EMPTY = { serviceDate: '', timeSlot: '', address: '', details: '' };

// Booking details are kept in this tab while the visitor signs up or logs in
function readDraft(id) {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null');
    return draft?.professionalId === id ? { ...EMPTY, ...draft.values } : EMPTY;
  } catch {
    return EMPTY;
  }
}

export default function BookService() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { timeSlots, serviceName, city } = useMeta();

  const [pro, setPro] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [accountPrompt, setAccountPrompt] = useState(false);
  const [booked, setBooked] = useState(null);

  const form = useForm(readDraft(id), {
    serviceDate: rules.required,
    timeSlot: rules.required,
    address: rules.length(5, 200),
    details: rules.length(5, 600),
  });
  const { values, errors, onChange } = form;

  useEffect(() => {
    api
      .professional(id)
      .then((data) => setPro(data.professional))
      .catch(setLoadError);
  }, [id]);

  const isProfessional = user?.role === 'professional';
  const nextParam = encodeURIComponent(`/book/${id}`);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.runValidation()) return;

    if (!user) {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ professionalId: id, values }));
      setAccountPrompt(true);
      return;
    }

    form.setSubmitting(true);
    try {
      const { booking } = await api.createBooking({ professionalId: id, ...values });
      sessionStorage.removeItem(DRAFT_KEY);
      setBooked(booking);
    } catch (err) {
      form.applyServerError(err);
    } finally {
      form.setSubmitting(false);
    }
  };

  if (loadError) {
    return <NotFound title="Professional not found." text="This profile may have been removed." />;
  }
  if (!pro) return <Loader />;

  return (
    <div className="container page">
      <Link to={`/professionals/${id}`} className={styles.back}>
        <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" /> Back to professional profile
      </Link>

      <PageHeader size="md"
        eyebrow="Your home. Your schedule."
        title="Let’s get the details right."
        lead="Choose a time and tell your professional what needs doing."
      />

      <div className="split">
        <section className="card card-pad">
          <h2 className={`card-title ${authStyles.cardTitle}`}>Your service details</h2>

          <InfoBox title="Clear and simple" caps={false}>
            No advance payment. Your full address and phone number are shared only after {pro.name} accepts your
            request.
          </InfoBox>

          {isProfessional && (
            <Alert>You are logged in as a professional. Log in with a customer account to book a visit.</Alert>
          )}

          <form onSubmit={submit} noValidate>
            <Alert>{form.formError}</Alert>

            <FieldRow>
              <Field label="Service date" required error={errors.serviceDate}>
                <Input
                  type="date"
                  name="serviceDate"
                  value={values.serviceDate}
                  onChange={onChange}
                  min={todayISO()}
                  max={todayISO(90)}
                />
              </Field>
              <Field label="Preferred time" required error={errors.timeSlot}>
                <Select
                  name="timeSlot"
                  value={values.timeSlot}
                  onChange={onChange}
                  placeholder="Choose a time"
                  options={timeSlots}
                />
              </Field>
            </FieldRow>

            <Field label="Customer address" required error={errors.address}>
              <Input
                name="address"
                value={values.address}
                onChange={onChange}
                placeholder="House, street and area in Lahore"
                autoComplete="street-address"
                maxLength={200}
              />
            </Field>

            <Field label="Job details" required error={errors.details}>
              <Textarea
                name="details"
                value={values.details}
                onChange={onChange}
                placeholder="What would you like help with?"
                maxLength={600}
                rows={3}
              />
            </Field>

            <p className={styles.formNote}>
              {user
                ? `Your request goes to ${pro.name}. You can follow it on your dashboard.`
                : 'You’ll sign up or log in next to confirm this booking.'}
            </p>

            <Button type="submit" arrow loading={form.submitting} disabled={isProfessional}>
              {user ? 'Send booking request' : 'Continue to account'}
            </Button>
          </form>
        </section>

        <BookingAside pro={pro} serviceName={serviceName(pro.service)} city={city} loggedIn={Boolean(user)} />
      </div>

      {/* Shown to visitors who are not logged in yet */}
      <Modal
        open={accountPrompt}
        onClose={() => setAccountPrompt(false)}
        success
        title="Your details are ready."
        actions={
          <>
            <Button size="sm" to={`/signup?next=${nextParam}`}>
              Create Customer Account
            </Button>
            <Button size="sm" variant="outline" to={`/login?as=customer&next=${nextParam}`}>
              I already have an account · Log in
            </Button>
            <Button size="sm" variant="outline" onClick={() => setAccountPrompt(false)}>
              Back to booking
            </Button>
          </>
        }
      >
        Create a customer account or log in to send your booking request. Your details are saved in this tab.
      </Modal>

      {/* Shown after the booking is saved */}
      <Modal
        open={Boolean(booked)}
        onClose={() => navigate('/dashboard')}
        title="Your booking request is sent"
        actions={
          <Button size="sm" onClick={() => navigate('/dashboard')}>
            View my bookings
          </Button>
        }
      >
        {booked && (
          <div className={styles.summary}>
            <span>
              {booked.professional.name} · {booked.professional.serviceName}
            </span>
            <span>Booking #{booked.code}</span>
            <span>
              {formatDate(booked.serviceDate)} · {booked.timeSlot}
            </span>
            <span>{booked.address}</span>
            <span>{booked.details}</span>
            <span>{formatPKR(booked.hourlyRate)} / hour</span>
            <span className={styles.small}>
              {booked.professional.name} will accept or decline soon. Labour is charged per hour. Materials are agreed
              separately.
            </span>
          </div>
        )}
      </Modal>
    </div>
  );
}
