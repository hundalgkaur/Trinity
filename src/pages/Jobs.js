
import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const res = await axios.get(`${API_BASE_URL}/api/jobs`, config);
        setJobs(res.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        console.error(`Error fetching jobs: ${err.message}`);
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        await axios.delete(`${API_BASE_URL}/api/jobs/${id}`, config);
        setJobs(jobs.filter(job => job._id !== id));
        console.log('Job deleted successfully!');
      } catch (err) {
        setError(err.message);
        console.error(`Error deleting job: ${err.message}`);
      }
    }
  };

  if (loading) return <div className="loading-container">Loading jobs...</div>;
  if (error) return <div className="error-container">Error: {error}</div>;

  return (
    <div className="container-fluid">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">work</i>
          <div className="header-text">
            <h1>Job Management</h1>
            <p>Manage all job listings</p>
          </div>
        </div>
        <Link to="/addjob" className="btn-primary">
          <i className="material-icons">add</i>
          Add New Job
        </Link>
      </div>

      <div className="job-list-container">
        {jobs.map(job => (
          <div key={job._id} className="job-row">
            <div className="job-row-main">
                <div className="job-row-title">{job.title}</div>
                <div className="job-row-company">{job.company}</div>
            </div>
            <div className="job-row-details">
                <div className="job-row-detail">
                    <i className="material-icons">location_on</i>
                    <span>{job.location}</span>
                </div>
                <div className="job-row-detail">
                    <i className="material-icons">attach_money</i>
                    <span>{job.salary}</span>
                </div>
                <div className="job-row-detail">
                    <i className="material-icons">business_center</i>
                    <span>{job.jobType}</span>
                </div>
            </div>
            <div className="job-row-actions">
              <Link to={`/editjob/${job._id}`} className="action-button edit-button">
                <i className="material-icons">edit</i>
              </Link>
              <button className="action-button delete-button" onClick={() => handleDelete(job._id)}>
                <i className="material-icons">delete</i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;
