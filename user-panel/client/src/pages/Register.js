import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import API_BASE_URL from '../config';
import './Register.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('jobseeker');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await axios.post(`/api/auth/register`, {
        name,
        email,
        password,
        role,
        phone,
      });
      setMessage('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <i className="material-icons logo-icon">person_add</i>
          <h1>Register Account</h1>
          <p>Create your job portal account</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="input-group">
            <i className="material-icons">person</i>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              placeholder="Full Name"
            />
          </div>

          <div className="input-group">
            <i className="material-icons">email</i>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Email Address"
            />
          </div>

          <div className="input-group">
            <i className="material-icons">phone</i>
            <input 
              type="text" 
              value={phone} 
              onChange={(e) => setPhone(e.target.value)} 
              required 
              placeholder="Phone Number"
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

          <div className="input-group">
            <i className="material-icons">assignment_ind</i>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="jobseeker">Job Seeker</option>
              <option value="employer">Employer</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">
            <i className="material-icons">person_add</i> Register
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('successful') ? 'success-message' : 'error-message'}`}>
            {message}
          </div>
        )}

        <div className="register-footer">
            Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;