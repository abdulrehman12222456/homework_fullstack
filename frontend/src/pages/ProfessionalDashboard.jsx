import { useCallback, useEffect, useState } from 'react';
import PageHeader from '../components/ui/PageHeader.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import Loader from '../components/ui/Loader.jsx';
import Modal from '../components/ui/Modal.jsx';
import BookingItem from '../components/dashboard/BookingItem.jsx';
import DashboardSection from '../components/dashboard/DashboardSection.jsx';
import styles from '../components/dashboard/dashboard.module.css';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useMeta } from '../context/MetaContext.jsx';
import { firstName, formatDate, formatPKR, formatPhone } from '../utils/format.js';

export default function ProfessionalDashboard() {
  const { user, professional, setProfessional } = useAuth();
  const { serviceName } = useMeta();
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null); // { type: 'accepted' | 'declined', booking }
  const [viewing, setViewing] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(() => {
    api
      .myBookings()
      .then((data) => setBookings(data.bookings))
      .catch((err) => setError(err.message));
  }, []);

  useEffect(load, [load]);

  const act = async (booking, action) => {
    setBusyId(booking.id);
    setError('');
    try {
      const { booking: updated } = await api.updateBooking(booking.id, action);
      setBookings((list) => list.map((b) => (b.id === updated.id ? updated : b)));
      if (action === 'accept') setResult({ type: 'accepted', booking: updated });
      if (action === 'decline') setResult({ type: 'declined', booking: updated });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const toggleAvailability = async () => {
    try {
      const data = await api.setAvailability(!professional.availableToday);
      setProfessional(data.professional);
    } catch (err) {
      setError(err.message);
    }
  };

  const goToUpcoming = () => {
    setResult(null);
    document.getElementById('upcoming')?.scrollIntoView({ behavior: 'smooth' });
  };

  const list = bookings || [];
  const requests = list.filter((b) => b.status === 'pending');
  const upcoming = list.filter((b) => b.status === 'accepted');
  const past = list.filter((b) => ['completed', 'declined', 'cancelled'].includes(b.status)).reverse();

  return (
    <div className="container page">
      <PageHeader size="md"
        eyebrow="Your work. Your schedule."
        title={`Welcome, ${firstName(user.name)}.`}
        lead="Reply to new requests, plan your upcoming visits and set your availability."
      />

      <Alert action={{ label: 'Reload', onClick: () => { setError(''); load(); } }}>{error}</Alert>

      <div className="split">
        <div className="stack">
          {bookings === null ? (
            <Loader />
          ) : (
            <>
              <DashboardSection
                title="New requests"
                count={requests.length}
                empty="No new requests right now. Keep your availability on so customers can book you."
              >
                {requests.map((b) => (
                  <BookingItem
                    key={b.id}
                    booking={b}
                    view="professional"
                    actions={
                      <>
                        <Button size="sm" onClick={() => act(b, 'accept')} loading={busyId === b.id}>
                          Accept request
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => act(b, 'decline')} disabled={busyId === b.id}>
                          Decline
                        </Button>
                      </>
                    }
                  />
                ))}
              </DashboardSection>

              <DashboardSection id="upcoming" title="Upcoming jobs" count={upcoming.length} empty="Accepted visits will show here.">
                {upcoming.map((b) => (
                  <BookingItem
                    key={b.id}
                    booking={b}
                    view="professional"
                    actions={
                      <>
                        <Button size="sm" variant="outline" onClick={() => setViewing(b)}>
                          View details
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => act(b, 'complete')} loading={busyId === b.id}>
                          Mark as completed
                        </Button>
                      </>
                    }
                  />
                ))}
              </DashboardSection>

              <DashboardSection title="Past jobs" empty="Completed, declined and cancelled jobs will show here.">
                {past.map((b) => (
                  <BookingItem key={b.id} booking={b} view="professional" />
                ))}
              </DashboardSection>
            </>
          )}
        </div>

        {professional && (
          <aside className={styles.aside}>
            <h2 className={styles.asideTitle}>Your profile</h2>

            <div className={styles.switchRow}>
              <div>
                <p className={styles.switchLabel}>Available today</p>
                <p className={styles.switchHint}>Shown on your profile and search results</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={professional.availableToday}
                aria-label="Available today"
                className={`${styles.switch} ${professional.availableToday ? styles.switchOn : ''}`}
                onClick={toggleAvailability}
              />
            </div>

            <dl className={styles.details}>
              <div>
                <dt>Service</dt>
                <dd>{serviceName(professional.service)}</dd>
              </div>
              <div>
                <dt>Service area</dt>
                <dd>{professional.area}, Lahore</dd>
              </div>
              <div>
                <dt>Rates</dt>
                <dd>
                  {formatPKR(professional.hourlyRate)} / hour · {formatPKR(professional.dailyRate)} / day
                </dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{professional.verified ? 'Verified professional' : 'Waiting for verification'}</dd>
              </div>
            </dl>

            <div style={{ marginTop: 26 }}>
              <Button variant="outline" to={`/professionals/${professional.id}`}>
                View public profile
              </Button>
            </div>
            <p className={styles.switchHint} style={{ marginTop: 18 }}>
              To change your service, rates or area, contact the Home-Work team.
            </p>
          </aside>
        )}
      </div>

      <Modal
        open={result?.type === 'accepted'}
        onClose={() => setResult(null)}
        title="✓ Request accepted"
        actions={
          <>
            <Button size="sm" onClick={goToUpcoming}>
              See upcoming jobs
            </Button>
            <Button size="sm" variant="outline" onClick={() => setResult(null)}>
              Back to requests
            </Button>
          </>
        }
      >
        {result && `${firstName(result.booking.customer.name)}’s visit has moved to Upcoming jobs. The customer now sees it as confirmed.`}
      </Modal>

      <Modal
        open={result?.type === 'declined'}
        onClose={() => setResult(null)}
        title="Request declined"
        actions={
          <Button size="sm" onClick={() => setResult(null)}>
            Back to requests
          </Button>
        }
      >
        This request has been removed from your list. The customer will see that it was declined.
      </Modal>

      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title="Your upcoming visit"
        actions={
          <Button size="sm" onClick={() => setViewing(null)}>
            Back to jobs
          </Button>
        }
      >
        {viewing && (
          <div className={styles.detailList}>
            <span>
              {formatDate(viewing.serviceDate)} · {viewing.timeSlot}
            </span>
            <span>
              {viewing.customer.name}
              {viewing.customer.phone ? ` · ${formatPhone(viewing.customer.phone)}` : ''}
            </span>
            <span>{viewing.address}</span>
            <span>{viewing.details}</span>
            <span>{formatPKR(viewing.hourlyRate)} / hour</span>
            <span style={{ color: 'var(--text-muted)', marginTop: 6 }}>
              Bring your usual tools and agree any materials with the customer. Check the date and neighbourhood
              before you leave.
            </span>
          </div>
        )}
      </Modal>
    </div>
  );
}
