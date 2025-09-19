import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useLocation } from 'react-router-dom';
import API_BASE_URL from '../config';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');

  const urlLocation = useLocation();

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = {};
        if (keyword) params.keyword = keyword;
        if (location) params.location = location;
        if (jobType) params.jobType = jobType;

        const response = await axios.get(`${API_BASE_URL}/api/jobs`, { params });
        setJobs(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [keyword, location, jobType]);

  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">work</i>
          <div className="header-text">
            <h1>Job Listings</h1>
            <p>Find your next career opportunity</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSearch} className="job-search-form">
        <div className="input-group">
          <i className="material-icons">search</i>
          <input
            type="text"
            placeholder="Keyword (e.g., React, Engineer)"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <div className="input-group">
          <i className="material-icons">location_on</i>
          <input
            type="text"
            placeholder="Location (e.g., New York, Remote)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div className="input-group">
          <i className="material-icons">work_outline</i>
          <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Temporary">Temporary</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <button type="submit" className="btn-primary">
          <i className="material-icons">search</i> Search
        </button>
      </form>

      {loading ? (
        <p className="loading-message">Loading jobs...</p>
      ) : error ? (
        <p className="error-message">Error: {error.message}</p>
      ) : jobs.length === 0 ? (
        <p className="no-results-message">No jobs available at the moment matching your criteria.</p>
      ) : (
        <div className="job-list-grid">
          {jobs.map(job => (
            <div key={job._id} className="job-card">
              <Link to={`/jobs/${job._id}`} className="job-card-link">
                <h2 className="job-card-title">{job.title}</h2>
                <h3 className="job-card-company">{job.company} - {job.location}</h3>
                <p className="job-card-description">{job.description.substring(0, 150)}...</p>
                <div className="job-card-meta">
                  <span className="job-card-type"><i className="material-icons">business_center</i> {job.jobType}</span>
                  <span className="job-card-salary"><i className="material-icons">attach_money</i> {job.salary || 'Not specified'}</span>
                </div>
              </Link>
              <Link to={`/apply/${job._id}`} className="btn-primary apply-button">
                <i className="material-icons">how_to_reg</i> Apply Now
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Jobs;