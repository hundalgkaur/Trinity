import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ScheduleInterview.css';

const ScheduleInterview = () => {
  const { id } = useParams(); // Application ID
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // For fetch errors
  const [message, setMessage] = useState(''); // For success messages
  const [formError, setFormError] = useState(''); // For form submission errors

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
        const res = await axios.get(`/api/applications/${id}`, config);
        setApplication(res.data);
        // Pre-fill if existing data
        setFormData({
          interviewDate: res.data.interviewDate ? new Date(res.data.interviewDate).toISOString().split('T')[0] : '',
          interviewTime: res.data.interviewTime || '',
          interviewLocationOrLink: res.data.interviewLocationOrLink || '', // Corrected: removed .data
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
    setMessage(''); // Clear previous messages
    setFormError('');   // Clear previous errors
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      };
      await axios.patch(`/api/applications/${id}/schedule-interview`, formData, config);
      setMessage('Interview scheduled and email sent successfully!');
      navigate('/applications'); // Go back to applications list
    } catch (err) {
      console.error(`Error scheduling interview: ${err.response?.data?.message || err.message}`);
      setFormError(`Failed to schedule interview: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return <div className="container">Loading application details...</div>;
  if (error) return <div className="container error-message">Error: {error}</div>;
  if (!application) return <div className="container">Application not found.</div>;

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">schedule</i>
          <div className="header-text">
            <h1>Schedule Interview</h1>
            <p>Set up interview details for the applicant</p>
          </div>
        </div>
      </div>

      <div className="schedule-interview-card">
        {message && <p className="success-message">{message}</p>}
        {formError && <p className="error-message">{formError}</p>} {/* Use formError here */}
        <form onSubmit={handleSubmit} className="schedule-interview-form">
          <div className="input-group">
            <label htmlFor="interviewDate">Interview Date</label>
            <input type="date" id="interviewDate" name="interviewDate" value={interviewDate} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label htmlFor="interviewTime">Interview Time</label>
            <input type="time" id="interviewTime" name="interviewTime" value={interviewTime} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label htmlFor="interviewLocationOrLink">Location / Meeting Link</label>
            <input type="text" id="interviewLocationOrLink" name="interviewLocationOrLink" value={interviewLocationOrLink} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label htmlFor="interviewerName">Interviewer Name</label>
            <input type="text" id="interviewerName" name="interviewerName" value={interviewerName} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-primary">Schedule Interview & Send Email</button>
        </form>
      </div>
    </div>
  );
};

export default ScheduleInterview;
