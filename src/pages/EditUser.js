import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import { useNavigate, useParams } from 'react-router-dom';

function EditUser() {
  const { id } = useParams(); // Get user ID from URL
  const navigate = useNavigate();

  const [name, setName] = useState(''); // Changed from username to name
  const [email, setEmail] = useState('');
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
        const response = await axios.get(`http://localhost:5001/api/users/${id}`, config);
        const userData = response.data;
        setName(userData.name); // Changed from setUsername(userData.username)
        setEmail(userData.email);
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
    setMessage(''); // Clear previous messages
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const response = await axios.patch(`${API_BASE_URL}/api/users/${id}`, {
        name, // Changed from username to name
        email,
        role,
      }, config);

      setMessage(response.data.message || 'User updated successfully!');
      navigate('/users'); // Redirect to users list
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update user.');
      console.error(err);
    }
  };

  if (loading) return <div className="container">Loading user data...</div>;
  if (error) return <div className="container error-message">Error: {error}</div>;

  return (
    <div className="container">
      <h1>Edit User</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label> {/* Changed label from Username to Name */}
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required /> {/* Changed value and onChange */}
        </div>
        <div>
          <label>Email:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="jobseeker">Job Seeker</option>
            <option value="employer">Employer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button type="submit">Update User</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default EditUser;