import { formatDate, plural } from '../../utils/format.js';
import styles from './profile.module.css';

function Stars({ value }) {
  const full = Math.round(value);
  return (
    <span className={styles.stars} aria-label={`${value} out of 5 stars`}>
      {'★'.repeat(full)}
      <span className={styles.starsOff}>{'★'.repeat(5 - full)}</span>
    </span>
  );
}

export default function ReviewsCard({ pro, reviews }) {
  return (
    <section className="card card-pad">
      <div className={styles.reviewsHead}>
        <h2 className="card-title">What customers say</h2>
        {pro.reviewCount > 0 && (
          <p className={styles.reviewsTotal}>
            {pro.rating.toFixed(1)} ({plural(pro.reviewCount, 'review')})
          </p>
        )}
      </div>

      {reviews.length === 0 ? (
        <p className={styles.emptyReviews}>No reviews yet. Reviews appear here after completed visits.</p>
      ) : (
        <ul className={styles.reviewList}>
          {reviews.map((r) => (
            <li key={r.id} className={styles.review}>
              <p className={styles.reviewMeta}>
                <Stars value={r.rating} />
                <span>
                  {r.authorName}
                  {r.authorArea ? ` · ${r.authorArea}` : ''}
                </span>
              </p>
              <p className={styles.quote}>“{r.comment}”</p>
              <p className={styles.reviewDate}>
                {formatDate(r.reviewDate)}
                {r.isSample ? ' · Sample review' : ''}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
