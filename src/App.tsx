import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AddDonationPage } from './pages/AddDonationPage';
import { SheltersPage } from './pages/SheltersPage';
import { AddShelterRequestPage } from './pages/AddShelterRequestPage';
import { ClaimRunPage } from './pages/ClaimRunPage';
import { DeliveryStatusPage } from './pages/DeliveryStatusPage';
import { ActivityLogPage } from './pages/ActivityLogPage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add-donation" element={<AddDonationPage />} />
          <Route path="/shelters" element={<SheltersPage />} />
          <Route path="/add-shelter-request" element={<AddShelterRequestPage />} />
          <Route path="/claim" element={<ClaimRunPage />} />
          <Route path="/delivery" element={<DeliveryStatusPage />} />
          <Route path="/activity" element={<ActivityLogPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
