import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Layout } from './components/Layout';
import { Loading } from './components/Loading';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { DonationsPage } from './pages/DonationsPage';
import { AddDonationPage } from './pages/AddDonationPage';
import { SheltersPage } from './pages/SheltersPage';
import { AddShelterRequestPage } from './pages/AddShelterRequestPage';
import { ClaimRunPage } from './pages/ClaimRunPage';
import { DeliveryStatusPage } from './pages/DeliveryStatusPage';
import { ActivityLogPage } from './pages/ActivityLogPage';

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route - Auth */}
        <Route 
          path="/auth" 
          element={user ? <Navigate to="/" replace /> : <AuthPage />} 
        />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/donations" element={<DonationsPage />} />
                  <Route path="/add-donation" element={<AddDonationPage />} />
                  <Route path="/shelters" element={<SheltersPage />} />
                  <Route path="/add-shelter-request" element={<AddShelterRequestPage />} />
                  <Route path="/claim" element={<ClaimRunPage />} />
                  <Route path="/delivery" element={<DeliveryStatusPage />} />
                  <Route path="/activity" element={<ActivityLogPage />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
