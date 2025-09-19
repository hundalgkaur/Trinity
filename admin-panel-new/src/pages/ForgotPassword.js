import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import { useNavigate } from 'react-router-dom';
import './ForgotPassword.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/auth/forgot-password`, { email });
      setMessage('OTP sent to your email.');
      // Navigate to OTP verification page, passing email as state
      navigate('/verify-otp', { state: { email } });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error sending OTP.');
      console.error(err);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <div className="forgot-password-header">
          <i className="material-icons logo-icon">lock_reset</i>
          <h1>Forgot Password</h1>
          <p>Enter your email to receive an OTP</p>
        </div>

        <form onSubmit={handleSubmit} className="forgot-password-form">
          <div className="input-group">
            <i className="material-icons">email</i>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Enter your email"
            />
          </div>

          <button type="submit" className="btn-primary">
            <i className="material-icons">send</i> Send OTP
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('OTP sent') ? 'success-message' : 'error-message'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
