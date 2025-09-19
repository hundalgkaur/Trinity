import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './Applications.css';

const Applications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

  const normalizePath = (path) => {
    if (!path) return '';
    return path.replace(/\\/g, '/');
  };

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const res = await axios.get(`${API_BASE_URL}/api/applications`, config);
      setApplications(res.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      console.error(`Error fetching applications: ${err.message}`);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleSelectApplication = async (applicationId) => {
    setMessage(''); // Clear previous messages
    setError('');   // Clear previous errors
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.patch(`/api/applications/${applicationId}/select`, {}, config);
      setMessage('Application selected successfully!');
      fetchApplications();
    } catch (err) {
      console.error('Error selecting application:', err);
      setError(`Failed to select application: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return <div className="loading-container">Loading applications...</div>;
  if (error) return <div className="error-container">Error: {error}</div>;

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">assignment</i>
          <div className="header-text">
            <h1>Application Management</h1>
            <p>Review and manage all job applications</p>
          </div>
        </div>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="applications-grid">
        {applications.map(app => (
          <div key={app._id} className="application-card">
            <div className="application-card-header">
              <h2 className="job-title">{app.job ? app.job.title : 'N/A'}</h2>
              <span className={`status-badge ${app.selectionStatus}`}>{app.selectionStatus}</span>
            </div>
            <div className="application-card-body">
              <div className="applicant-info">
                <div className="applicant-avatar">
                  {app.applicant ? app.applicant.name.charAt(0).toUpperCase() : 'N'}
                </div>
                <div>
                  <div className="applicant-name">{app.applicant ? app.applicant.name : 'N/A'}</div>
                  <div className="applicant-email">{app.applicant ? app.applicant.email : 'N/A'}</div>
                </div>
              </div>
              <div className="application-details">
                <div className="detail-item">
                  <i className="material-icons">phone</i>
                  <span>{app.applicant ? app.applicant.phoneNumber : 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <i className="material-icons">payment</i>
                  <span>{app.paymentStatus || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <i className="material-icons">email</i>
                  <span>{app.emailStatus || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  {app.resume ? (
                      <a href={`${API_BASE_URL}/${normalizePath(app.resume)}`} target="_blank" rel="noopener noreferrer" className="resume-link">
                        <i className="material-icons">description</i>
                        View Resume
                      </a>
                    ) : (
                      <span>N/A</span>
                    )}
                </div>
              </div>
            </div>
            <div className="application-card-footer">
                {app.paymentStatus === 'success' && (
                    <Link to={`/schedule-interview/${app._id}`} className="btn-primary">
                        <i className="material-icons">schedule</i>
                        Schedule Interview
                    </Link>
                )}
                {(app.selectionStatus === 'pending' || app.selectionStatus === 'not_selected') && (
                    <button className="btn-primary" onClick={() => navigate(`/select-candidate-form/${app._id}`)}>
                        <i className="material-icons">how_to_reg</i>
                        Select Application
                    </button>
                )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Applications;
