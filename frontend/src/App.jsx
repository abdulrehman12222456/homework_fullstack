import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import FindWorkers from './pages/FindWorkers.jsx';
import ProfessionalProfile from './pages/ProfessionalProfile.jsx';
import BookService from './pages/BookService.jsx';
import Login from './pages/Login.jsx';
import CustomerSignup from './pages/CustomerSignup.jsx';
import ProfessionalSignup from './pages/ProfessionalSignup.jsx';
import CustomerDashboard from './pages/CustomerDashboard.jsx';
import ProfessionalDashboard from './pages/ProfessionalDashboard.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="find-workers" element={<FindWorkers />} />
        <Route path="professionals/:id" element={<ProfessionalProfile />} />
        <Route path="book/:id" element={<BookService />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<CustomerSignup />} />
        <Route path="join" element={<ProfessionalSignup />} />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute role="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="pro/dashboard"
          element={
            <ProtectedRoute role="professional">
              <ProfessionalDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
