import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import './MyApplications.css';
import ApplicationDetailsPopup from './ApplicationDetailsPopup';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);

  useEffect(() => {
    const fetchMyApplications = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const res = await axios.get(`/api/applications/my`, config);
        setApplications(res.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching my applications:', err);
        setLoading(false);
      }
    };
    fetchMyApplications();
  }, []);

  const handleApplicationClick = (application) => {
    setSelectedApplication(application);
  };

  const handleClosePopup = () => {
    setSelectedApplication(null);
  };

  const handleDeleteApplication = async (applicationId) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.delete(`/api/applications/${applicationId}`, config);
      setApplications(applications.filter(app => app._id !== applicationId));
      handleClosePopup();
    } catch (err) {
      console.error('Error deleting application:', err);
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
            <h1>My Applications</h1>
            <p>View the status of your job applications</p>
          </div>
        </div>
      </div>

      {applications.length === 0 ? (
        <p className="no-results-message">You have not submitted any applications yet.</p>
      ) : (
        <div className="applications-list-grid">
          {applications.map(app => (
            <div key={app._id} className="application-card" onClick={() => handleApplicationClick(app)}>
              <h3 className="application-card-title">{app.job ? app.job.title : 'N/A'}</h3>
              <p className="application-card-company">{app.job ? app.job.company : 'N/A'}</p>
              <p className="application-card-status">Payment Status: <span className={`status-badge ${app.paymentStatus ? app.paymentStatus.toLowerCase() : ''}`}>{app.paymentStatus}</span></p>
              <p className="application-card-date">Applied Date: {new Date(app.appliedDate).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}

      {selectedApplication && (
        <ApplicationDetailsPopup
          application={selectedApplication}
          onClose={handleClosePopup}
          onDelete={handleDeleteApplication}
        />
      )}
    </div>
  );
};

export default MyApplications;