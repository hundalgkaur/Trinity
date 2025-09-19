import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import './EditProfile.css';

function EditProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false); // New state for edit mode

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
      setLoading(false);
    } else {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setFormData({
          name: parsedUser.name || '',
          email: parsedUser.email || '',
          phone: parsedUser.phone || '',
        });
        setLoading(false);
      } else {
        navigate('/login');
      }
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      };
      await axios.put(`/api/users/profile`, formData, config);
      setMessage('Profile updated successfully!');
      // Update user in AuthContext and localStorage
      const updatedUser = { ...user, ...formData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      // If AuthContext has a function to update user, call it here
      // e.g., updateUserInContext(updatedUser);
      setIsEditing(false); // Exit edit mode on successful save
    } catch (err) {
      console.error('Error updating profile:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || 'Failed to update profile.');
    }
  };

  const handleCancelEdit = () => {
    // Reset formData to original user data and exit edit mode
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
    }
    setIsEditing(false);
    setMessage('');
    setError('');
  };

  if (loading) {
    return <div className="loading-container">Loading profile...</div>;
  }

  return (
    <div className="container edit-profile-page">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">person</i>
          <div className="header-text">
            <h1>Your Profile</h1>
            <p>View and manage your personal information</p>
          </div>
        </div>
      </div>

      <div className="profile-form-card">
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        {!isEditing ? (
          <div className="profile-display">
            <div className="profile-item">
              <strong>Name:</strong> <span>{user?.name}</span>
            </div>
            <div className="profile-item">
              <strong>Email:</strong> <span>{user?.email}</span>
            </div>
            <div className="profile-item">
              <strong>Phone:</strong> <span>{user?.phone || 'N/A'}</span>
            </div>
            <div className="profile-item">
              <strong>Role:</strong> <span>{user?.role}</span>
            </div>
            {/* Add more fields to display */}
            <button onClick={() => setIsEditing(true)} className="btn-primary edit-button">
              <i className="material-icons">edit</i> Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="edit-profile-form">
            <div className="input-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="phone">Phone:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            {/* Add more fields as needed */}
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                <i className="material-icons">save</i> Save Changes
              </button>
              <button type="button" onClick={handleCancelEdit} className="btn-secondary cancel-button">
                <i className="material-icons">cancel</i> Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default EditProfile;