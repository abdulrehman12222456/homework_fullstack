import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useMeta } from '../../context/MetaContext.jsx';
import Alert from '../ui/Alert.jsx';

export default function Layout() {
  const { pathname } = useLocation();
  const { error, reload } = useMeta();

  // Start every new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      {error && (
        <div className="container" style={{ paddingTop: 16 }}>
          <Alert action={{ label: 'Try again', onClick: reload }}>{error}</Alert>
        </div>
      )}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
