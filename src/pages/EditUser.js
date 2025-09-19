
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import { useNavigate, useParams } from 'react-router-dom';
import './EditUser.css';

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState(''); // New state for phone
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const response = await axios.get(`/api/users/${id}`, config);
        const userData = response.data;
        setName(userData.name);
        setEmail(userData.email);
        setPhone(userData.phone || ''); // Set phone, default to empty string if not present
        setRole(userData.role);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        console.error('Error fetching user:', err);
      }
    };

    fetchUser();
  }, [id]);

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

      const response = await axios.patch(`/api/users/${id}`, {
        name,
        email,
        phone, // Include phone in the request
        role,
      }, config);

      setMessage(response.data.message || 'User updated successfully!');
      navigate('/users');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update user.');
      console.error(err);
    }
  };

  if (loading) return <div className="loading-container">Loading user data...</div>;
  if (error) return <div className="error-container">Error: {error}</div>;

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">edit</i>
          <div className="header-text">
            <h1>Edit User</h1>
            <p>Modify user account details</p>
          </div>
        </div>
      </div>

      <div className="edit-user-card">
        <form onSubmit={handleSubmit} className="edit-user-form">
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
            <i className="material-icons">assignment_ind</i>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="jobseeker">Job Seeker</option>
              <option value="employer">Employer</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">
            <i className="material-icons">save</i>
            Update User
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

export default EditUser;
