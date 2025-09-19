
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config';
import './Payment.css';

const Payment = () => {
  const { jobId: applicationId } = useParams();
  const navigate = useNavigate();
  const [transactionId, setTransactionId] = useState('');
  const [message, setMessage] = useState('');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
  const [loadingQr, setLoadingQr] = useState(true);
  const [qrError, setQrError] = useState(null);

  const upiId = 'gkhundal00001@okhdfcbank';
  const payeeName = 'UnitPlacements';
  const amount = 750;
  const currency = 'INR';
  const transactionNote = `ApplicationPayment-${applicationId}`;

  const upiLink = `upi://pay?pa=${upiId}&pn=${payeeName}&am=${amount}&cu=${currency}&tn=${transactionNote}`;

  useEffect(() => {
    const fetchQrCode = async () => {
      try {
        const res = await axios.get(`/api/payment/qr-code?upiLink=${encodeURIComponent(upiLink)}`);
        setQrCodeDataUrl(res.data.qrCodeDataUrl);
      } catch (err) {
        console.error('Error fetching QR code:', err);
        setQrError('Failed to load QR code. Please try again.');
      } finally {
        setLoadingQr(false);
      }
    };
    fetchQrCode();
  }, [upiLink]);

  const handleConfirmPayment = async () => {
    if (!transactionId) {
      setMessage('Please enter a Transaction ID.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      };

      const res = await axios.post(
        `/api/applications/${applicationId}/confirm-payment`,
        { transactionId },
        config
      );

      setMessage(res.data.message || 'Payment confirmed successfully!');
      navigate('/applications');
    } catch (err) {
      console.error('Error confirming payment:', err.response?.data?.message || err.message);
      setMessage(`Failed to confirm payment: ${err.response?.data?.message || err.message}`);
    }
  };

  return (
    <div className="container payment-page">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">payment</i>
          <div className="header-text">
            <h1>Payment for Job Application</h1>
            <p>Application ID: {applicationId}</p>
          </div>
        </div>
      </div>

      <div className="payment-card">
        <div className="qr-section">
          <p className="qr-instruction">
            Scan this QR code or use the UPI link below to pay:
          </p>
          {loadingQr ? (
            <p className="loading-message">Loading QR Code...</p>
          ) : qrError ? (
            <p className="error-message">{qrError}</p>
          ) : (
            <img src={qrCodeDataUrl} alt="UPI QR Code" className="qr-code-image" />
          )}
          <p className="upi-link-text">
            <a href={upiLink} target="_blank" rel="noopener noreferrer">{upiLink}</a>
          </p>
          <p className="amount-to-pay">
            Amount to Pay: <span>{amount} Rupees</span>
          </p>
          <p className="transaction-note">After making the payment, please enter the UPI Transaction ID (UTR) below.</p>
        </div>

        <div className="transaction-id-section">
          <div className="input-group">
            <label htmlFor="transactionId">
              <i className="material-icons">receipt</i> UPI Transaction ID (UTR):
            </label>
            <input
              type="text"
              id="transactionId"
              value={transactionId}
              onChange={(e) => setTransactionId(e.target.value)}
              required
              placeholder="Enter Transaction ID"
            />
          </div>

          <button onClick={handleConfirmPayment} className="btn-primary">
            <i className="material-icons">check_circle</i> Confirm Payment
          </button>
        </div>

        {message && <p className={`message ${message.includes('Failed') || message.includes('Incorrect') || message.includes('cancelled') || message.includes('used') ? 'error-message' : 'success-message'}`}>{message}</p>}
      </div>
    </div>
  );
};

export default Payment;
