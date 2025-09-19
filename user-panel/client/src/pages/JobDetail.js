import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './JobDetail.css';
import { useAuth } from '../components/AuthContext';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(`/api/jobs/${id}`);
        setJob(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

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
    <div className="container job-detail-page">
      <div className="job-detail-card">
        <div className="job-detail-header">
          <h1>{job.title}</h1>
          <h2>{job.company} - {job.location}</h2>
        </div>

        <div className="job-detail-meta">
          <div className="meta-item">
            <i className="material-icons">work_outline</i>
            <span>{job.jobType}</span>
          </div>
          <div className="meta-item">
            <i className="material-icons">attach_money</i>
            <span>{job.salary || 'Not specified'}</span>
          </div>
          <div className="meta-item">
            <i className="material-icons">event</i>
            <span>Posted: {new Date(job.postedDate).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="job-detail-section">
          <h3>Description:</h3>
          <p>{job.description}</p>
        </div>

        {job.requirements && job.requirements.length > 0 && (
          <div className="job-detail-section">
            <h3>Requirements:</h3>
            <ul>
              {job.requirements.map((req, index) => (
                <li key={index}><i className="material-icons">check_circle_outline</i> {req}</li>
              ))}
            </ul>
          </div>
        )}
        {isLoggedIn && (
          <button onClick={() => navigate(`/apply/${job._id}`)} className="btn-primary">
            <i className="material-icons">how_to_reg</i> Apply Now
          </button>
        )}
      </div>
    </div>
  );
}

export default JobDetail;