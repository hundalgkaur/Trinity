import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config';
import '.././pages/Users.css'; // Import Users.css for consistent styling

const ScheduleInterview = () => {
  const { id } = useParams(); // Application ID
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    interviewDate: '',
    interviewTime: '',
    interviewLocationOrLink: '',
    interviewerName: '',
  });

  const { interviewDate, interviewTime, interviewLocationOrLink, interviewerName } = formData;

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const res = await axios.get(`http://localhost:5001/api/applications/${id}`, config);
        setApplication(res.data);
        // Pre-fill if existing data
        setFormData({
          interviewDate: res.data.interviewDate ? new Date(res.data.interviewDate).toISOString().split('T')[0] : '',
          interviewTime: res.data.interviewTime || '',
          interviewLocationOrLink: res.data.interviewLocationOrLink || '',
          interviewerName: res.data.interviewerName || '',
        });
        setLoading(false);
      } catch (err) {
        setError(err.message);
        console.error(`Error fetching application for scheduling: ${err.message}`);
        setLoading(false);
      }
    };
    fetchApplication();
  }, [id]);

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
      await axios.patch(`${API_BASE_URL}/api/applications/${id}/schedule-interview`, formData, config);
      alert('Interview scheduled and email sent successfully!');
      navigate('/applications'); // Go back to applications list
    } catch (err) {
      console.error(`Error scheduling interview: ${err.response?.data?.message || err.message}`);
      alert(`Failed to schedule interview: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return <div className="users-container">Loading application details...</div>;
  if (error) return <div className="users-container error-message">Error: {error}</div>;
  if (!application) return <div className="users-container">Application not found.</div>;

  return (
    <div className="users-container">
      <h1>Schedule Interview for {application.name} ({application.job ? application.job.title : 'N/A'})</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="interviewDate">Interview Date</label>
          <input type="date" id="interviewDate" name="interviewDate" value={interviewDate} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="interviewTime">Interview Time</label>
          <input type="time" id="interviewTime" name="interviewTime" value={interviewTime} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="interviewLocationOrLink">Location / Meeting Link</label>
          <input type="text" id="interviewLocationOrLink" name="interviewLocationOrLink" value={interviewLocationOrLink} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="interviewerName">Interviewer Name</label>
          <input type="text" id="interviewerName" name="interviewerName" value={interviewerName} onChange={handleChange} required />
        </div>
        <button type="submit" className="action-button">Schedule Interview & Send Email</button>
      </form>
    </div>
  );
};

export default ScheduleInterview;
