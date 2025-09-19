import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config';
import './SelectedCandidateDetailsForm.css'; // Import for consistent styling

const SelectedCandidateDetailsForm = () => {
  const { id: selectedCandidateId } = useParams(); // Get SelectedCandidate ID
  const navigate = useNavigate();

  const [application, setApplication] = useState(null); // To store application details for display
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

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
        const res = await axios.get(`/api/selected-candidates/${selectedCandidateId}`, config);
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
    setMessage(''); // Clear previous messages
    setError('');   // Clear previous errors
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      };
      // Send data to update the SelectedCandidate entry using its ID
      await axios.patch(`/api/selected-candidates/${selectedCandidateId}`, formData, config);
      setMessage('Selected candidate details saved successfully!');
      navigate('/selected-candidates'); // Go back to selected candidates list
    } catch (err) {
      console.error(`Error saving selected candidate details: ${err.response?.data?.message || err.message}`);
      setError(`Failed to save selected candidate details: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return <div className="container">Loading details...</div>;
  if (error) return <div className="container error-message">Error: {error}</div>;
  if (!application) return <div className="container">Application not found.</div>;

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">person_add</i>
          <div className="header-text">
            <h1>Edit Selected Candidate Details</h1>
            <p>Modify details for the selected candidate</p>
          </div>
        </div>
      </div>

      <div className="selected-candidate-details-card">
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit} className="selected-candidate-details-form">
          <div className="input-group">
            <label htmlFor="fullSalary">Full Salary</label>
            <input type="number" id="fullSalary" name="fullSalary" value={fullSalary} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label htmlFor="halfSalary">Half Salary (Advance)</label>
            <input type="number" id="halfSalary" name="halfSalary" value={halfSalary} onChange={handleChange} readOnly /> {/* Read-only */}
          </div>
          <div className="input-group">
            <label htmlFor="joiningDate">Joining Date</label>
            <input type="date" id="joiningDate" name="joiningDate" value={joiningDate} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label htmlFor="paymentToCandidateStatus">Payment Status (TP)</label>
            <select id="paymentToCandidateStatus" name="paymentToCandidateStatus" value={paymentToCandidateStatus} onChange={handleChange} required>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
            </select>
          </div>
          <button type="submit" className="btn-primary">Save Details</button>
        </form>
      </div>
    </div>
  );
};

export default SelectedCandidateDetailsForm;
