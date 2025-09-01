import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config';
import '.././pages/Users.css'; // For consistent styling

const SelectCandidateForm = () => {
  const { id: applicationId } = useParams(); // Get Application ID
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    fullSalary: '',
    halfSalary: '',
    joiningDate: '',
    trinityFee: '',
  });

  const { fullSalary, halfSalary, joiningDate, trinityFee } = formData;

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        // Fetch the Application details
        const res = await axios.get(`${API_BASE_URL}/api/applications/${applicationId}`, config);
        setApplication(res.data);
        // Pre-fill salary from job if available
        if (res.data.job && res.data.job.salary) {
          setFormData(prevData => ({
            ...prevData,
            fullSalary: res.data.job.salary,
            halfSalary: (parseFloat(res.data.job.salary) / 2).toString(),
          }));
        }
        setLoading(false);
      } catch (err) {
        setError(err.message);
        console.error(`Error fetching application details: ${err.message}`);
        setLoading(false);
      }
    };
    fetchApplication();
  }, [applicationId]);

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
      // API call to create SelectedCandidate with full details
      await axios.post(`${API_BASE_URL}/api/selected-candidates`, {
        applicationId: application._id,
        fullSalary: parseFloat(fullSalary),
        halfSalary: parseFloat(halfSalary),
        joiningDate: joiningDate,
        trinityFee: parseFloat(trinityFee),
      }, config);

      alert('Candidate selected and details saved successfully!');
      navigate('/selected-candidates'); // Go back to selected candidates list
    } catch (err) {
      console.error(`Error saving selected candidate details: ${err.response?.data?.message || err.message}`);
      alert(`Failed to save selected candidate details: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return <div className="users-container">Loading application details...</div>;
  if (error) return <div className="users-container error-message">Error: {error}</div>;
  if (!application) return <div className="users-container">Application not found.</div>;

  return (
    <div className="users-container">
      <h1>Select Candidate Details for {application.name} ({application.job ? application.job.title : 'N/A'})</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullSalary">Full Salary</label>
          <input type="number" id="fullSalary" name="fullSalary" value={fullSalary} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="halfSalary">Half Salary (Advance)</label>
          <input type="number" id="halfSalary" name="halfSalary" value={halfSalary} onChange={handleChange} readOnly />
        </div>
        <div className="form-group">
          <label htmlFor="joiningDate">Joining Date</label>
          <input type="date" id="joiningDate" name="joiningDate" value={joiningDate} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="trinityFee">Amount to be paid to Trinity</label>
          <input type="number" id="trinityFee" name="trinityFee" value={trinityFee} onChange={handleChange} required />
        </div>
        <button type="submit" className="action-button">Save Details</button>
      </form>
    </div>
  );
};

export default SelectCandidateForm;
