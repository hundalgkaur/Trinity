import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Users.css'; // Import Users.css for consistent styling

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
        const res = await axios.get('http://localhost:5001/api/jobs', config);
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
        await axios.delete(`http://localhost:5001/api/jobs/${id}`, config);
        setJobs(jobs.filter(job => job._id !== id));
        console.log('Job deleted successfully!');
      } catch (err) {
        setError(err.message);
        console.error(`Error deleting job: ${err.message}`);
      }
    }
  };

  if (loading) return <div className="users-container">Loading jobs...</div>;
  if (error) return <div className="users-container error-message">Error: {error}</div>;

  return (
    <div className="users-container">
      <h1>Job Management</h1>
      <Link to="/addjob" className="add-user-button">Add New Job</Link>
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Company</th>
            <th>Location</th>
            <th>Salary</th>
            <th>Job Type</th>
            <th>Experience Level</th>
            <th>Work Mode</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map(job => (
            <tr key={job._id}>
              <td data-label="ID">{job._id}</td>
              <td data-label="Title">{job.title}</td>
              <td data-label="Company">{job.company}</td>
              <td data-label="Location">{job.location}</td>
              <td data-label="Salary">{job.salary}</td>
              <td data-label="Job Type">{job.jobType}</td>
              <td data-label="Experience Level">{job.experienceLevel}</td>
              <td data-label="Work Mode">{job.workMode}</td>
              <td data-label="Actions">
                <Link to={`/editjob/${job._id}`}><button className="action-button edit-button">Edit</button></Link>
                <button className="action-button delete-button" onClick={() => handleDelete(job._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Jobs;