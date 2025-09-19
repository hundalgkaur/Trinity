import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import JobStatsChart from '../components/JobStatsChart'; // Import JobStatsChart
import './EmployerDashboard.css';

function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [jobStats, setJobStats] = useState([]); // New state for job stats
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(true);
  const [loadingJobStats, setLoadingJobStats] = useState(true); // New loading state
  const [errorJobs, setErrorJobs] = useState(null);
  const [errorApplications, setErrorApplications] = useState(null);
  const [errorJobStats, setErrorJobStats] = useState(null); // New error state
  const [message, setMessage] = useState(''); // New state for success messages
  const [error, setError] = useState(''); // New state for error messages

  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    requirements: '',
    salary: '',
    jobType: 'Full-time',
    experienceLevel: 'Entry-level',
    workMode: 'On-site',
  });

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchEmployerData = async () => {
      try {
        const jobsResponse = await axios.get(`/api/jobs/employer/my-jobs`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setJobs(jobsResponse.data);
      } catch (err) {
        setErrorJobs(err);
      } finally {
        setLoadingJobs(false);
      }

      try {
        const applicationsResponse = await axios.get(`/api/applications/employer/my-job-applications`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setApplications(applicationsResponse.data);
      } catch (err) {
        setErrorApplications(err);
      } finally {
        setLoadingApplications(false);
      }

      // Fetch job statistics
      try {
        const statsResponse = await axios.get(`/api/jobs/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setJobStats(statsResponse.data);
      } catch (err) {
        setErrorJobStats(err);
      } finally {
        setLoadingJobStats(false);
      }
    };

    if (token) {
      fetchEmployerData();
    }
  }, [token]);

  const handleJobChange = (e) => {
    setNewJob({ ...newJob, [e.target.name]: e.target.value });
  };

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages
    setError('');   // Clear previous errors
    try {
      const response = await axios.post(`/api/jobs`, { ...newJob, requirements: newJob.requirements.split(',').map(req => req.trim()) }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs([...jobs, response.data]);
      setNewJob({
        title: '',
        company: '',
        location: '',
        description: '',
        requirements: '',
        salary: '',
        jobType: 'Full-time',
        experienceLevel: 'Entry-level',
        workMode: 'On-site',
      });
      setMessage('Job posted successfully!'); // Use state message
    } catch (err) {
      setError('Failed to post job: ' + (err.response?.data?.message || err.message)); // Use state error
    }
  };

  const handleApplicationStatusChange = async (appId, newStatus) => {
    setMessage(''); // Clear previous messages
    setError('');   // Clear previous errors
    try {
      await axios.patch(`/api/applications/${appId}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setApplications(applications.map(app => app._id === appId ? { ...app, status: newStatus } : app));
      setMessage('Application status updated!'); // Use state message
    } catch (err) {
      setError('Failed to update application status: ' + (err.response?.data?.message || err.message)); // Use state error
    }
  };

  const user = JSON.parse(localStorage.getItem('user'));
  if (!user || (user.role !== 'employer' && user.role !== 'admin')) {
    return <div className="container">You do not have permission to view this page.</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">dashboard</i>
          <div className="header-text">
            <h1>Employer Dashboard</h1>
            <p>Manage your job postings and applications</p>
          </div>
        </div>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="dashboard-section">
        <h2><i className="material-icons">bar_chart</i> Job Statistics</h2>
        {loadingJobStats ? (
          <p className="loading-message">Loading job statistics...</p>
        ) : errorJobStats ? (
          <p className="error-message">Error loading job statistics: {errorJobStats.message}</p>
        ) : jobStats.length === 0 ? (
          <p className="no-results-message">No job statistics available.</p>
        ) : (
          <div className="chart-container">
            <JobStatsChart data={jobStats} />
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <h2><i className="material-icons">add_box</i> Post a New Job</h2>
        <div className="form-card">
          <form onSubmit={handleJobSubmit} className="job-post-form">
            <div className="input-group">
              <i className="material-icons">title</i>
              <input type="text" name="title" value={newJob.title} onChange={handleJobChange} required placeholder="Job Title" />
            </div>
            <div className="input-group">
              <i className="material-icons">business</i>
              <input type="text" name="company" value={newJob.company} onChange={handleJobChange} required placeholder="Company Name" />
            </div>
            <div className="input-group">
              <i className="material-icons">location_on</i>
              <input type="text" name="location" value={newJob.location} onChange={handleJobChange} required placeholder="Location" />
            </div>
            <div className="input-group">
              <i className="material-icons">description</i>
              <textarea name="description" value={newJob.description} onChange={handleJobChange} rows="5" required placeholder="Job Description"></textarea>
            </div>
            <div className="input-group">
              <i className="material-icons">assignment</i>
              <input type="text" name="requirements" value={newJob.requirements} onChange={handleJobChange} placeholder="Requirements (comma-separated)" />
            </div>
            <div className="input-group">
              <i className="material-icons">attach_money</i>
              <input type="text" name="salary" value={newJob.salary} onChange={handleJobChange} placeholder="Salary" />
            </div>
            <div className="input-group">
              <i className="material-icons">work_outline</i>
              <select name="jobType" value={newJob.jobType} onChange={handleJobChange}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Temporary">Temporary</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div className="input-group">
              <i className="material-icons">trending_up</i>
              <select name="experienceLevel" value={newJob.experienceLevel} onChange={handleJobChange}>
                <option value="Entry-level">Entry-level</option>
                <option value="Mid-level">Mid-level</option>
                <option value="Senior-level">Senior-level</option>
              </select>
            </div>
            <div className="input-group">
              <i className="material-icons">computer</i>
              <select name="workMode" value={newJob.workMode} onChange={handleJobChange}>
                <option value="On-site">On-site</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <button type="submit" className="btn-primary"><i className="material-icons">send</i> Post Job</button>
          </form>
        </div>
      </section>

      <section className="dashboard-section">
        <h2><i className="material-icons">work</i> Your Posted Jobs</h2>
        {loadingJobs ? (
          <p className="loading-message">Loading your jobs...</p>
        ) : errorJobs ? (
          <p className="error-message">Error loading jobs: {errorJobs.message}</p>
        ) : jobs.length === 0 ? (
          <p className="no-results-message">You haven't posted any jobs yet.</p>
        ) : (
          <div className="job-list-grid">
            {jobs.map(job => (
              <div key={job._id} className="job-card">
                <Link to={`/jobs/${job._id}`} className="job-card-link">
                  <h3 className="job-card-title">{job.title}</h3>
                  <p className="job-card-company">{job.company} - {job.location}</p>
                  <p className="job-card-description">{job.description.substring(0, 100)}...</p>
                  <div className="job-card-meta">
                    <span><i className="material-icons">business_center</i> {job.jobType}</span>
                    <span><i className="material-icons">attach_money</i> {job.salary || 'N/A'}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <h2><i className="material-icons">assignment</i> Applications for Your Jobs</h2>
        {loadingApplications ? (
          <p className="loading-message">Loading applications...</p>
        ) : errorApplications ? (
          <p className className="error-message">Error loading applications: {errorApplications.message}</p>
        ) : applications.length === 0 ? (
          <p className="no-results-message">No applications received yet.</p>
        ) : (
          <div className="applications-list-grid">
            {applications.map(app => (
              <div key={app._id} className="application-card">
                <h3 className="application-card-title">Applicant: {app.applicant.name}</h3>
                <p className="application-card-job">Applied for: {app.job.title} at {app.job.company}</p>
                <p className="application-card-status">Status: <span className={`status-badge ${app.status ? app.status.toLowerCase() : ''}`}>{app.status}</span></p>
                <p className="application-card-date">Applied Date: {new Date(app.appliedDate).toLocaleDateString()}</p>
                <div className="application-card-actions">
                  <Link to={`/applications/${app._id}`} className="btn-primary"><i className="material-icons">visibility</i> View Details</Link>
                  <div className="input-group">
                    <select value={app.status} onChange={(e) => handleApplicationStatusChange(app._id, e.target.value)}>
                      <option value="Pending">Pending</option>
                      <option value="Reviewed">Reviewed</option>
                      <option value="Interviewed">Interviewed</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default EmployerDashboard;