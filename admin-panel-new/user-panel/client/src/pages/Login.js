import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import API_BASE_URL from '../config';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`/api/auth/login`, {
        email,
        password,
      });
      setMessage('Login successful!');
      login(response.data.token, response.data.user);
      navigate('/');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Login failed.');
      console.error(err);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <i className="material-icons logo-icon">business_center</i>
          <h1>User Login</h1>
          <p>Access your job portal account</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <i className="material-icons">email</i>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Email"
            />
          </div>

          <div className="input-group">
            <i className="material-icons">lock</i>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Password"
            />
          </div>

          <button type="submit" className="btn-primary">
            <i className="material-icons">login</i> Login
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('successful') ? 'success-message' : 'error-message'}`}>
            {message}
          </div>
        )}

        <div className="login-footer">
            <Link to="/forgot-password">Forgot Password?</Link>
            <span> | </span>
            <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;