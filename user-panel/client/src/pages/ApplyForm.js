
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config';
import './ApplyForm.css';

function ApplyForm() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const { name, email, phone } = formData;

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(`/api/jobs/${jobId}`);
        setJob(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [resumeFile, setResumeFile] = useState(null);

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const token = localStorage.getItem('token');

      const formDataToSend = new FormData();
      formDataToSend.append('jobId', jobId);
      formDataToSend.append('name', name);
      formDataToSend.append('email', email);
      formDataToSend.append('phone', phone);
      if (resumeFile) {
        formDataToSend.append('resume', resumeFile);
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      };

      const res = await axios.post(`/api/applications`, formDataToSend, config);
      setMessage('Application submitted successfully! Proceeding to payment...');
      navigate(`/payment/${res.data._id}`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to submit application.');
      console.error('Error submitting application:', err.response?.data?.message || err.message);
    }
  };

  if (loading) {
    return <div className="loading-container">Loading job details...</div>;
  }

  if (error) {
    return <div className="error-container">Error: {error.message}</div>;
  }

  if (!job) {
    return <div className="no-results-message">Job not found.</div>;
  }

  return (
    <div className="container apply-form-page">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">how_to_reg</i>
          <div className="header-text">
            <h1>Apply for: {job.title}</h1>
            <p>at {job.company}</p>
          </div>
        </div>
      </div>

      <div className="apply-form-card">
        <form onSubmit={handleSubmit} className="apply-form">
          <div className="input-group">
            <i className="material-icons">person</i>
            <input type="text" name="name" value={name} onChange={handleChange} required placeholder="Your Name" />
          </div>
          <div className="input-group">
            <i className="material-icons">email</i>
            <input type="email" name="email" value={email} onChange={handleChange} required placeholder="Email" />
          </div>
          <div className="input-group">
            <i className="material-icons">phone</i>
            <input type="tel" name="phone" value={phone} onChange={handleChange} placeholder="Phone Number" />
          </div>
          <div className="input-group file-input-group">
            <i className="material-icons">upload_file</i>
            <label htmlFor="resume" className="file-input-label">Upload Resume/CV (PDF, DOC, DOCX)</label>
            <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" onChange={handleFileChange} required />
            {resumeFile && <span className="file-name">{resumeFile.name}</span>}
          </div>

          <div className="job-details-summary-card">
            <h3>Job Details Confirmation:</h3>
            <div className="detail-item">
              <i className="material-icons">work</i><span>Title: {job.title}</span>
            </div>
            <div className="detail-item">
              <i className="material-icons">business</i><span>Company: {job.company}</span>
            </div>
            <div className="detail-item">
              <i className="material-icons">location_on</i><span>Location: {job.location}</span>
            </div>
            <div className="detail-item">
              <i className="material-icons">attach_money</i><span>Salary: {job.salary || 'Not specified'}</span>
            </div>
            <div className="detail-item">
              <i className="material-icons">category</i><span>Job Type: {job.jobType}</span>
            </div>
            <div className="detail-item">
              <i className="material-icons">trending_up</i><span>Experience: {job.experienceLevel || 'Not specified'}</span>
            </div>
            <div className="detail-item">
              <i className="material-icons">computer</i><span>Work Mode: {job.workMode ? job.workMode.join(', ') : 'Not specified'}</span>
            </div>
          </div>

          <button type="submit" className="btn-primary">
            <i className="material-icons">send</i> Submit Application & Proceed to Payment
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('successfully') ? 'success-message' : 'error-message'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default ApplyForm;
