import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config';
import '.././pages/Users.css'; // Import Users.css for consistent styling

const SelectedCandidateDetailsForm = () => {
  const { id: selectedCandidateId } = useParams(); // Get SelectedCandidate ID
  const navigate = useNavigate();

  const [application, setApplication] = useState(null); // To store application details for display
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    fullSalary: '',
    halfSalary: '',
    joiningDate: '',
    paymentToCandidateStatus: 'pending', // Changed from status to paymentToCandidateStatus
  });

  const { fullSalary, halfSalary, joiningDate, paymentToCandidateStatus } = formData;

  useEffect(() => {
    const fetchSelectedCandidateDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        // Fetch the SelectedCandidate details using its ID
        const res = await axios.get(`${API_BASE_URL}/api/selected-candidates/${selectedCandidateId}`, config);
        const selectedCandidateData = res.data;

        setApplication(selectedCandidateData.application); // Store the populated application object for display

        setFormData({
          fullSalary: selectedCandidateData.fullSalary || '',
          halfSalary: selectedCandidateData.halfSalary || '',
          joiningDate: selectedCandidateData.joiningDate ? new Date(selectedCandidateData.joiningDate).toISOString().split('T')[0] : '',
          paymentToCandidateStatus: selectedCandidateData.paymentToCandidateStatus || 'pending', // Changed from status
        });
        setLoading(false);
      } catch (err) {
        setError(err.message);
        console.error(`Error fetching selected candidate details: ${err.message}`);
        setLoading(false);
      }
    };
    fetchSelectedCandidateDetails();
  }, [selectedCandidateId]);

  // Effect to calculate halfSalary when fullSalary changes
  useEffect(() => {
    if (fullSalary && !isNaN(fullSalary)) {
      setFormData((prevData) => ({
        ...prevData,
        halfSalary: (parseFloat(fullSalary) / 2).toString(),
      }));
    } else if (fullSalary === '') {
      setFormData((prevData) => ({
        ...prevData,
        halfSalary: '',
      }));
    }
  }, [fullSalary]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      };
      // Send data to update the SelectedCandidate entry using its ID
      await axios.patch(`${API_BASE_URL}/api/selected-candidates/${selectedCandidateId}`, formData, config);
      alert('Selected candidate details saved successfully!');
      navigate('/selected-candidates'); // Go back to selected candidates list
    } catch (err) {
      console.error(`Error saving selected candidate details: ${err.response?.data?.message || err.message}`);
      alert(`Failed to save selected candidate details: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return <div className="users-container">Loading details...</div>;
  if (error) return <div className="users-container error-message">Error: {error}</div>;
  if (!application) return <div className="users-container">Application not found.</div>;

  return (
    <div className="users-container">
      <h1>Add Details for Selected Candidate: {application.name}</h1>
      <p>Job: {application.job ? application.job.title : 'N/A'} at {application.job ? application.job.company : 'N/A'}</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullSalary">Full Salary</label>
          <input type="number" id="fullSalary" name="fullSalary" value={fullSalary} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="halfSalary">Half Salary (Advance)</label>
          <input type="number" id="halfSalary" name="halfSalary" value={halfSalary} onChange={handleChange} readOnly /> {/* Read-only */}
        </div>
        <div className="form-group">
          <label htmlFor="joiningDate">Joining Date</label>
          <input type="date" id="joiningDate" name="joiningDate" value={joiningDate} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="paymentToCandidateStatus">Payment Status (TP)</label>
          <select id="paymentToCandidateStatus" name="paymentToCandidateStatus" value={paymentToCandidateStatus} onChange={handleChange} required>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
          </select>
        </div>
        <button type="submit" className="action-button">Save Details</button>
      </form>
    </div>
  );
};

export default SelectedCandidateDetailsForm;
