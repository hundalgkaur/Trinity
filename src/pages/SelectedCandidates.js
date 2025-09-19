import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './SelectedCandidates.css';

const SelectedCandidates = () => {
  const navigate = useNavigate();
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

  const fetchSelectedCandidates = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const res = await axios.get(`/api/selected-candidates`, config);
      setSelectedCandidates(res.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      console.error(`Error fetching selected candidates: ${err.message}`);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSelectedCandidates();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this selected candidate?')) {
      setMessage(''); // Clear previous messages
      setError('');   // Clear previous errors
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        await axios.delete(`/api/selected-candidates/${id}`, config);
        setMessage('Selected candidate deleted successfully!');
        fetchSelectedCandidates();
      } catch (err) {
        console.error(`Error deleting selected candidate: ${err.response?.data?.message || err.message}`);
        setError(`Failed to delete selected candidate: ${err.response?.data?.message || err.message}`);
      }
    }
  };

  if (loading) return <div className="loading-container">Loading selected candidates...</div>;
  if (error) return <div className="error-container">Error: {error}</div>;

  return (
    <div className="container-fluid">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">check_circle</i>
          <div className="header-text">
            <h1>Selected Candidates</h1>
            <p>View and manage all selected candidates</p>
          </div>
        </div>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="selected-candidates-grid">
        {selectedCandidates.map(candidate => (
          <div key={candidate._id} className="candidate-card">
            <div className="candidate-card-header">
                <h2 className="candidate-name">{candidate.application && candidate.application.applicant ? candidate.application.applicant.name : 'N/A'}</h2>
                <span className="job-title">{candidate.application && candidate.application.job ? candidate.application.job.title : 'N/A'}</span>
            </div>
            <div className="candidate-card-body">
                <div className="candidate-detail">
                    <i className="material-icons">email</i>
                    <span>{candidate.application ? candidate.application.email : 'N/A'}</span>
                </div>
                <div className="candidate-detail">
                    <i className="material-icons">phone</i>
                    <span>{candidate.application ? candidate.application.phone : 'N/A'}</span>
                </div>
                <div className="candidate-detail">
                    <i className="material-icons">attach_money</i>
                    <span>Full Salary: {candidate.fullSalary || 'N/A'}</span>
                </div>
                <div className="candidate-detail">
                    <i className="material-icons">money_off</i>
                    <span>Half Salary: {candidate.halfSalary || 'N/A'}</span>
                </div>
                <div className="candidate-detail">
                    <i className="material-icons">event</i>
                    <span>Joining Date: {candidate.joiningDate ? new Date(candidate.joiningDate).toLocaleDateString() : 'N/A'}</span>
                </div>
                <div className="candidate-detail">
                    <i className="material-icons">payment</i>
                    <span>Payment Status (TP): {candidate.paymentToCandidateStatus || 'N/A'}</span>
                </div>
            </div>
            <div className="candidate-card-footer">
                <button className="btn-primary edit-button" onClick={() => navigate(`/selected-candidate-details/${candidate._id}`)}>
                    <i className="material-icons">edit</i>
                </button>
                <button className="btn-primary delete-button" onClick={() => handleDelete(candidate._id)}>
                    <i className="material-icons">delete</i>
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectedCandidates;