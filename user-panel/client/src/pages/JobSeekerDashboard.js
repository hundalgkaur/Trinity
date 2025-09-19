import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import { useNavigate } from 'react-router-dom';
import './JobSeekerDashboard.css';

function JobSeekerDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchApplications = async () => {
      if (!token || !user || user.role !== 'jobseeker') {
        setLoading(false);
        setError({ message: 'You must be logged in as a job seeker to view your applications.' });
        return;
      }

      try {
        const response = await axios.get(`/api/applications/my`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setApplications(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [token, user]);

  if (loading) {
    return <div className="loading-container">Loading your applications...</div>;
  }

  if (error) {
    return <div className="error-container">Error: {error.message}</div>;
  }

  if (!token || !user || user.role !== 'jobseeker') {
    return <div className="container">Please log in as a job seeker to view your applications.</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">dashboard</i>
          <div className="header-text">
            <h1>Job Seeker Dashboard</h1>
            <p>Overview of your job applications</p>
          </div>
        </div>
      </div>

      <section className="dashboard-section">
        <h2><i className="material-icons">assignment</i> Your Applications</h2>
        {applications.length === 0 ? (
          <p className="no-results-message">You haven't applied for any jobs yet.</p>
        ) : (
          <div className="applications-list-grid">
            {applications.map(app => (
              <div key={app._id} className="application-card">
                <h3 className="application-card-title">{app.job.title} at {app.job.company}</h3>
                <p className="application-card-status">Status: <span className={`status-badge ${app.status ? app.status.toLowerCase() : ''}`}>{app.status}</span></p>
                <p className="application-card-date">Applied Date: {new Date(app.appliedDate).toLocaleDateString()}</p>
                {app.resumeText && (
                  <div className="application-card-section">
                    <h4><i className="material-icons">description</i> Your Resume:</h4>
                    <p>{app.resumeText.substring(0, 200)}...</p>
                  </div>
                )}
                {app.coverLetter && (
                  <div className="application-card-section">
                    <h4><i className="material-icons">mail_outline</i> Your Cover Letter:</h4>
                    <p>{app.coverLetter.substring(0, 200)}...</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default JobSeekerDashboard;