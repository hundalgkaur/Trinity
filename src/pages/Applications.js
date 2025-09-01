import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './Applications.css'; // Import Applications.css for specific styling

const Applications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
      console.log('Applications from backend:', res.data);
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
  }, []); // Fetch applications on component mount

  const handleSendInterviewEmail = async (applicationId) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.post(`${API_BASE_URL}/api/applications/${applicationId}/send-interview-email`, {}, config);
      alert('Interview email sent successfully!');
      // Optionally, refetch applications to update the emailStatus in the table
      fetchApplications();
    } catch (err) {
      console.error('Error sending interview email:', err);
      alert(`Failed to send interview email: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleSelectApplication = async (applicationId) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.patch(`${API_BASE_URL}/api/applications/${applicationId}/select`, {}, config);
      alert('Application selected successfully!');
      fetchApplications(); // Re-fetch applications to update the list
    } catch (err) {
      console.error('Error selecting application:', err);
      alert(`Failed to select application: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return <div className="applications-container">Loading applications...</div>;
  if (error) return <div className="applications-container error-message">Error: {error}</div>;

  return (
    <div className="applications-container">
      <h1>Application Management</h1>
      <div className="table-responsive-wrapper">
        <table className="applications-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Job Title</th>
              <th>Applicant Name</th>
              <th>Applicant Email</th>
              <th>Applicant Phone</th>
              <th>Resume</th>
              <th>Payment Status</th>
              <th>Email Status</th>
              <th>Selection Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => {
              console.log('Applicant:', app.applicant);
              return (
                <tr key={app._id}>
                  <td data-label="ID" className="column-id">{app._id}</td>
                  <td data-label="Job Title">{app.job ? app.job.title : 'N/A'}</td>
                  <td data-label="Applicant Name">{app.applicant ? app.applicant.name : 'N/A'}</td>
                  <td data-label="Applicant Email">{app.applicant ? app.applicant.email : 'N/A'}</td>
                  <td data-label="Applicant Phone" className="column-phone">{app.applicant ? app.applicant.phoneNumber : 'N/A'}</td>
                  <td data-label="Resume">
                    {app.resume ? (
                      <a href={`http://localhost:5000/${normalizePath(app.resume)}`} target="_blank" rel="noopener noreferrer">View Resume</a>
                    ) : (
                      'N/A'
                    )}
                  </td>
                  <td data-label="Payment Status">{app.paymentStatus || 'N/A'}</td>
                  <td data-label="Email Status">{app.emailStatus || 'N/A'}</td>
                  <td data-label="Selection Status">{app.selectionStatus || 'N/A'}</td>
                  <td data-label="Actions">
                    {app.paymentStatus === 'success' && app.emailStatus !== 'sent_interview_details' && (
                      <button className="action-button" onClick={() => handleSendInterviewEmail(app._id)}>Send Interview Email</button>
                    )}
                    {app.paymentStatus === 'success' && (
                      <Link to={`/schedule-interview/${app._id}`}><button className="action-button">Schedule Interview</button></Link>
                    )}
                    {(app.selectionStatus === 'pending' || app.selectionStatus === 'not_selected') && (
                      <button className="action-button" onClick={() => navigate(`/select-candidate-form/${app._id}`)}>Select Application</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Applications;
