
import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import { useNavigate, useLocation } from 'react-router-dom';
import './VerifyOtp.css';

function VerifyOtp() {
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email; // Get email from state

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!email) {
      setMessage('Email not found. Please go back to forgot password page.');
      return;
    }

    try {
      const response = await axios.post(`/api/auth/verify-otp`, { email, otp });
      setMessage(response.data.message);
      // Navigate to reset password page, passing the resetToken
      navigate('/reset-password', { state: { resetToken: response.data.resetToken } });
    } catch (err) {
      setMessage(err.response?.data?.message || 'OTP verification failed.');
      console.error(err);
    }
  };

  return (
    <div className="verify-otp-container">
      <div className="verify-otp-card">
        <div className="verify-otp-header">
          <i className="material-icons logo-icon">vpn_key</i>
          <h1>Verify OTP</h1>
          <p>Enter the OTP sent to your email</p>
        </div>

        <form onSubmit={handleSubmit} className="verify-otp-form">
          <div className="input-group">
            <i className="material-icons">lock_open</i>
            <input 
              type="text" 
              value={otp} 
              onChange={(e) => setOtp(e.target.value)} 
              required 
              placeholder="Enter OTP"
              maxLength="6"
            />
          </div>

          <button type="submit" className="btn-primary">
            <i className="material-icons">check_circle</i> Verify OTP
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('verified') ? 'success-message' : 'error-message'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default VerifyOtp;
