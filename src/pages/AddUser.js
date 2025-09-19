
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';
import './AddUser.css';

function AddUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState(''); // New state for phone
  const [role, setRole] = useState('jobseeker');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const response = await axios.post(`/api/users`, {
        name,
        email,
        password,
        phone, // Include phone in the request
        role,
      }, config);

      setMessage(response.data.message || 'User added successfully!');
      setName('');
      setEmail('');
      setPassword('');
      setPhone(''); // Clear phone field
      setRole('jobseeker');
      navigate('/users');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add user.');
      console.error(err);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">person_add</i>
          <div className="header-text">
            <h1>Add New User</h1>
            <p>Create a new user account</p>
          </div>
        </div>
      </div>

      <div className="add-user-card">
        <form onSubmit={handleSubmit} className="add-user-form">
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
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">
            <i className="material-icons">add</i>
            Add User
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

export default AddUser;
