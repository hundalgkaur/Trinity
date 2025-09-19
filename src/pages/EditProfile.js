
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import './EditProfile.css';

function EditProfile() {
  const navigate = useNavigate();
  const { user, logout, login } = useAuth(); // Get user from auth context

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user || !user.id) {
        setError('User not logged in.');
        setLoading(false);
        return;
      }
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const response = await axios.get(`${API_BASE_URL}/api/users/${user.id}`, config);
        const userData = response.data;
        setName(userData.name);
        setEmail(userData.email);
        setPhone(userData.phone || '');
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        console.error('Error fetching profile:', err);
      }
    };

    fetchProfile();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!user || !user.id) {
        setMessage('User not logged in. Cannot update profile.');
        return;
    }
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const response = await axios.patch(`${API_BASE_URL}/api/users/${user.id}`, {
        name,
        email,
        phone,
      }, config);

      setMessage(response.data.message || 'Profile updated successfully!');
      // Update auth context with new user data if needed
      login(token, { ...user, name, email, phone }); // Update user in context

    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update profile.');
      console.error(err);
    }
  };

  if (loading) return <div className="loading-container">Loading profile...</div>;
  if (error) return <div className="error-container">Error: {error}</div>;

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">account_circle</i>
          <div className="header-text">
            <h1>Edit Profile</h1>
            <p>Update your personal information</p>
          </div>
        </div>
      </div>

      <div className="edit-profile-card">
        <form onSubmit={handleSubmit} className="edit-profile-form">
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

          <button type="submit" className="btn-primary">
            <i className="material-icons">save</i>
            Save Changes
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default EditProfile;
