import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProfileHeader from '../components/profile/ProfileHeader.jsx';
import AboutCard from '../components/profile/AboutCard.jsx';
import ReviewsCard from '../components/profile/ReviewsCard.jsx';
import PlanVisitCard from '../components/profile/PlanVisitCard.jsx';
import PrepCard from '../components/profile/PrepCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import NotFound from './NotFound.jsx';
import { api } from '../api/client.js';
import { useMeta } from '../context/MetaContext.jsx';
import profileStyles from '../components/profile/profile.module.css';

export default function ProfessionalProfile() {
  const { id } = useParams();
  const { serviceName, city } = useMeta();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setData(null);
    setError(null);
    api
      .professional(id)
      .then(setData)
      .catch(setError);
  }, [id]);

  if (error) {
    return error.status === 404 ? (
      <NotFound title="Professional not found." text="This profile may have been removed." />
    ) : (
      <NotFound title="Something went wrong." text={error.message} />
    );
  }
  if (!data) return <Loader />;

  const { professional: pro, reviews } = data;

  return (
    <>
      <ProfileHeader pro={pro} serviceName={serviceName(pro.service)} city={city} />
      <div className={`container ${profileStyles.body}`}>
        <div className="split">
          <div className="stack">
            <AboutCard pro={pro} city={city} />
            <ReviewsCard pro={pro} reviews={reviews} />
          </div>
          <div className="stack">
            <PlanVisitCard pro={pro} />
            <PrepCard />
          </div>
        </div>
      </div>
    </>
  );
}
