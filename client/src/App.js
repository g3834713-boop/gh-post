import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DeliveryStatus from './pages/DeliveryStatus';
import AddressForm from './pages/AddressForm';
import TrackRoute from './pages/TrackRoute';
import SuccessPage from './pages/SuccessPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import Careers from './pages/Careers';
import TermsAndConditions from './pages/TermsAndConditions';
import ContactUs from './pages/ContactUs';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Footer from './components/Footer';
import './styles/index.css';

function App() {
  const [formData, setFormData] = useState({
    packageNumber: localStorage.getItem('activeTrackingCode') || '',
    fullName: '',
    phoneNumber: '',
    email: '',
    streetAddress: '',
    city: '',
    region: '',
    postalCode: '',
    country: 'Ghana',
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken') || null);

  const handleLogout = () => {
    setAdminToken(null);
    localStorage.removeItem('adminToken');
  };

  return (
    <Router>
      <Header formData={formData} setFormData={setFormData} />
      <Navbar adminToken={adminToken} onLogout={handleLogout} />
      <main style={{ flex: 1 }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<DeliveryStatus formData={formData} setFormData={setFormData} />} />
          <Route path="/address" element={<AddressForm formData={formData} setFormData={setFormData} />} />
          <Route path="/track-route" element={<TrackRoute formData={formData} />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/termsandconditions" element={<TermsAndConditions />} />

          {/* Admin Routes */}
          <Route 
            path="/unruly-business/login" 
            element={adminToken ? <Navigate to="/unruly-business" /> : <AdminLogin setAdminToken={setAdminToken} />} 
          />
          <Route 
            path="/unruly-business" 
            element={adminToken ? <AdminDashboard token={adminToken} /> : <Navigate to="/unruly-business/login" />} 
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
