import { useCallback, useEffect, useState } from 'react';
import PageHeader from '../components/ui/PageHeader.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import Loader from '../components/ui/Loader.jsx';
import Modal from '../components/ui/Modal.jsx';
import BookingItem, { StatusChip } from '../components/dashboard/BookingItem.jsx';
import DashboardSection from '../components/dashboard/DashboardSection.jsx';
import styles from '../components/dashboard/dashboard.module.css';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { firstName, formatDate, formatPKR, formatPhone } from '../utils/format.js';

const ACTIVE = ['pending', 'accepted'];

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState('');
  const [viewing, setViewing] = useState(null);
  const [cancelling, setCancelling] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    api
      .myBookings()
      .then((data) => setBookings(data.bookings))
      .catch((err) => setError(err.message));
  }, []);

  useEffect(load, [load]);

  const confirmCancel = async () => {
    setBusy(true);
    try {
      const { booking } = await api.updateBooking(cancelling.id, 'cancel');
      setBookings((list) => list.map((b) => (b.id === booking.id ? booking : b)));
      setCancelling(null);
    } catch (err) {
      setError(err.message);
      setCancelling(null);
    } finally {
      setBusy(false);
    }
  };

  const upcoming = (bookings || []).filter((b) => ACTIVE.includes(b.status));
  const history = (bookings || []).filter((b) => !ACTIVE.includes(b.status)).reverse();

  return (
    <div className="container page">
      <PageHeader size="md"
        eyebrow="Your home. Your bookings."
        title={`Welcome, ${firstName(user.name)}.`}
        lead="Keep track of your visits and book help whenever you need it."
      />

      <Alert action={{ label: 'Try again', onClick: () => { setError(''); load(); } }}>{error}</Alert>

      <div className="split">
        <div className="stack">
          {bookings === null ? (
            <Loader />
          ) : (
            <>
              <DashboardSection
                title="Upcoming visits"
                count={upcoming.length}
                empty="No upcoming visits. Find a professional and book your first visit."
              >
                {upcoming.map((b) => (
                  <BookingItem
                    key={b.id}
                    booking={b}
                    view="customer"
                    actions={
                      <>
                        <Button size="sm" variant="outline" onClick={() => setViewing(b)}>
                          View details
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setCancelling(b)}>
                          Cancel booking
                        </Button>
                      </>
                    }
                  />
                ))}
              </DashboardSection>

              <DashboardSection title="Booking history" empty="Past, cancelled and declined bookings will show here.">
                {history.map((b) => (
                  <BookingItem key={b.id} booking={b} view="customer" />
                ))}
              </DashboardSection>
            </>
          )}
        </div>

        <aside className="stack">
          <div className={styles.aside}>
            <h2 className={styles.asideTitle}>Need a hand with something else?</h2>
            <p className={styles.asideText}>Browse verified professionals near you and book in a few steps.</p>
            <Button to="/find-workers" arrow>
              Find Workers
            </Button>
          </div>

          <div className="card card-pad">
            <h2 className={styles.asideTitle}>Your account</h2>
            <dl className={styles.details}>
              <div>
                <dt>Name</dt>
                <dd>{user.name}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{formatPhone(user.phone)}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Area</dt>
                <dd>{user.area ? `${user.area}, Lahore` : 'Lahore'}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={viewing ? `${viewing.professional.name} · ${viewing.professional.serviceName}` : ''}
        actions={
          <Button size="sm" onClick={() => setViewing(null)}>
            Back to dashboard
          </Button>
        }
      >
        {viewing && (
          <div className={styles.detailList}>
            <span>Booking #{viewing.code}</span>
            <span>
              {formatDate(viewing.serviceDate)} · {viewing.timeSlot}
            </span>
            <span>{viewing.address}</span>
            <span>{viewing.details}</span>
            <span>{formatPKR(viewing.hourlyRate)} / hour</span>
            {viewing.professional.phone && <span>Phone: {formatPhone(viewing.professional.phone)}</span>}
            <span style={{ marginTop: 8 }}>
              <StatusChip status={viewing.status} />
            </span>
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(cancelling)}
        onClose={() => setCancelling(null)}
        title="Cancel this visit?"
        actions={
          <>
            <Button size="sm" onClick={confirmCancel} loading={busy}>
              Yes, cancel booking
            </Button>
            <Button size="sm" variant="outline" onClick={() => setCancelling(null)}>
              Keep booking
            </Button>
          </>
        }
      >
        {cancelling &&
          `The ${cancelling.professional.name} booking will move to booking history with a cancelled status. ${cancelling.professional.name} will see that it was cancelled.`}
      </Modal>
    </div>
  );
}
