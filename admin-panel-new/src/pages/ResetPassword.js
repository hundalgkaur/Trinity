import React, { useState } from 'react';
import API_BASE_URL from '../config';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import './ResetPassword.css';

function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const resetToken = location.state?.resetToken; // Get resetToken from state

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    if (!resetToken) {
        setMessage('Invalid or missing reset token.');
        return;
    }

    try {
      await axios.post(`/api/auth/reset-password`, { newPassword: password, resetToken });
      setMessage('Password has been reset successfully.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error resetting password.');
      console.error(err);
    }
  };

  return (
    <div className="reset-password-container">
      <div className="reset-password-card">
        <div className="reset-password-header">
          <i className="material-icons logo-icon">lock_reset</i>
          <h1>Reset Password</h1>
          <p>Enter your new password</p>
        </div>

        <form onSubmit={handleSubmit} className="reset-password-form">
          <div className="input-group">
            <i className="material-icons">lock</i>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="New Password"
            />
          </div>

          <div className="input-group">
            <i className="material-icons">lock_outline</i>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              required 
              placeholder="Confirm New Password"
            />
          </div>

          <button type="submit" className="btn-primary">
            <i className="material-icons">check_circle</i> Reset Password
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('successfully') ? 'success-message' : 'error-message'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;