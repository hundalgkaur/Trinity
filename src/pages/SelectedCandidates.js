import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './SelectedCandidates.css'; // Import SelectedCandidates.css for specific styling

const SelectedCandidates = () => {
  const navigate = useNavigate(); // Initialize useNavigate
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSelectedCandidates = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const res = await axios.get(`${API_BASE_URL}/api/selected-candidates`, config);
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
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        await axios.delete(`${API_BASE_URL}/api/selected-candidates/${id}`, config);
        alert('Selected candidate deleted successfully!');
        fetchSelectedCandidates(); // Re-fetch to update the list
      } catch (err) {
        console.error(`Error deleting selected candidate: ${err.response?.data?.message || err.message}`);
        alert(`Failed to delete selected candidate: ${err.response?.data?.message || err.message}`);
      }
    }
  };

  if (loading) return <div className="selected-candidates-container">Loading selected candidates...</div>;
  if (error) return <div className="selected-candidates-container error-message">Error: {error}</div>;

  return (
    <div className="selected-candidates-container">
      <h1>Selected Candidates</h1>
      <div className="table-responsive-wrapper">
        <table className="selected-candidates-table">
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Job Title</th>
              <th>Applicant Name</th>
              <th>Applicant Email</th>
              <th>Applicant Phone</th>
              <th>Full Salary</th>
              <th>Half Salary</th>
              <th>Joining Date</th>
              <th>Payment Status (TP)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {selectedCandidates.map(candidate => (
              <tr key={candidate._id}>
                <td data-label="Application ID">{candidate.application ? candidate.application._id : 'N/A'}</td>
                <td data-label="Job Title">{candidate.application && candidate.application.job ? candidate.application.job.title : 'N/A'}</td>
                <td data-label="Applicant Name">{candidate.application && candidate.application.applicant ? candidate.application.applicant.name : 'N/A'}</td>
                <td data-label="Applicant Email">{candidate.application ? candidate.application.email : 'N/A'}</td>
                <td data-label="Applicant Phone">{candidate.application ? candidate.application.phone : 'N/A'}</td>
                <td data-label="Full Salary">{candidate.fullSalary || 'N/A'}</td>
                <td data-label="Half Salary">{candidate.halfSalary || 'N/A'}</td>
                <td data-label="Joining Date">{candidate.joiningDate ? new Date(candidate.joiningDate).toLocaleDateString() : 'N/A'}</td>
                <td data-label="Payment Status (TP)">{candidate.paymentToCandidateStatus || 'N/A'}</td>
                <td data-label="Actions">
                  <button className="action-button" onClick={() => navigate(`/selected-candidate-details/${candidate._id}`)}>Edit</button>
                  <button className="action-button delete-button" onClick={() => handleDelete(candidate._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SelectedCandidates;
