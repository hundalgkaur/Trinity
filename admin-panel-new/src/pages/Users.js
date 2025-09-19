import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import axios from 'axios';
import { useAuth } from '../components/AuthContext';
import { Link } from 'react-router-dom';
import './Users.css';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user: currentUser } = useAuth();

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const response = await axios.get(`${API_BASE_URL}/api/users`, config);
      setUsers(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      console.error('Error fetching users:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        await axios.delete(`${API_BASE_URL}/api/users/${id}`, config);
        fetchUsers();
      } catch (err) {
        setError(err.message);
        console.error('Error deleting user:', err);
      }
    }
  };

  if (loading) return <div className="loading-container">Loading users...</div>;
  if (error) return <div className="error-container">Error: {error}</div>;

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">group</i>
          <div className="header-text">
            <h1>User Management</h1>
            <p>Manage user accounts and permissions</p>
          </div>
        </div>
        <Link to="/adduser" className="btn-primary">
          <i className="material-icons">add</i>
          Add New User
        </Link>
      </div>

      <div className="users-grid">
        {users.map((user) => (
          <div key={user._id} className="user-card">
            <div className="user-card-header">
              <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-email">{user.email}</span>
              </div>
              <span className={`user-role-badge ${user.role}`}>{user.role}</span>
            </div>
            <div className="user-card-body">
              <div className="user-id-container">
                <i className="material-icons">fingerprint</i>
                <span>{user._id}</span>
              </div>
            </div>
            <div className="user-card-footer">
              <Link to={`/edituser/${user._id}`} className="action-button edit-button">
                <i className="material-icons">edit</i>
                Edit
              </Link>
              <button 
                className="action-button delete-button" 
                onClick={() => handleDelete(user._id)}
              >
                <i className="material-icons">delete</i>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;