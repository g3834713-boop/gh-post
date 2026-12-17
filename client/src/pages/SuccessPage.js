import React, { useEffect } from 'react';

function SuccessPage() {
  useEffect(() => {
    // No automatic redirect - user stays on success page
  }, []);

  return (
    <div className="container">
      <div className="success-message" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
        <h2>Delivery Address Updated!</h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
          Your delivery address has been successfully saved.
        </p>
        <p>
          Your delivery address has been recorded for this shipment. Please contact your shipper or designated shipping representative for information about delivery arrangements and prior notices.
        </p>
        <div style={{ marginTop: '2rem', fontSize: '0.95rem', lineHeight: '1.8' }}>
          <p>📍 You may continue to track your delivery status using your package number.</p>
          <p>For shipment-specific information, please refer to the shipper or freight representative listed in your shipping documents.</p>
        </div>
      </div>
    </div>
  );
}

export default SuccessPage;
