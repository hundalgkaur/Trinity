import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config';
import './Users.css'; // Import Users.css for consistent styling

const AddJob = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    requirements: '', // Will be split by commas
    salary: '',
    jobType: 'Full-time', // Default value
    experienceLevel: 'Experienced', // Default value
    workMode: 'Offline', // Default value
  });

  const { title, company, location, description, requirements, salary, jobType, experienceLevel, workMode } = formData;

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

      // Split requirements string into an array
      const requirementsArray = requirements.split(',').map(req => req.trim()).filter(req => req !== '');

      const jobData = {
        ...formData,
        requirements: requirementsArray,
      };

      await axios.post(`${API_BASE_URL}/api/jobs`, jobData, config);
      console.log('Job added successfully!'); // Fallback for no notification
      navigate('/jobs'); // Navigate back to the jobs list
    } catch (err) {
      console.error(`Error adding job: ${err.response?.data?.message || err.message}`); // Fallback for no notification
    }
  };

  return (
    <div className="container">
      <h1>Add New Job</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Job Title</label>
          <input type="text" id="title" name="title" value={title} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="company">Company</label>
          <input type="text" id="company" name="company" value={company} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input type="text" id="location" name="location" value={location} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" value={description} onChange={handleChange} required></textarea>
        </div>
        <div className="form-group">
          <label htmlFor="requirements">Requirements (comma-separated)</label>
          <input type="text" id="requirements" name="requirements" value={requirements} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="salary">Salary</label>
          <input type="text" id="salary" name="salary" value={salary} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="jobType">Job Type</label>
          <select id="jobType" name="jobType" value={jobType} onChange={handleChange} required>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Temporary">Temporary</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <div className="form-group">
          <label>Experience Level</label>
          <div>
            <label>
              <input type="radio" name="experienceLevel" value="Entry-level" onChange={handleChange} checked={experienceLevel === 'Entry-level'} /> Entry-level
            </label>
            <label>
              <input type="radio" name="experienceLevel" value="Mid-level" onChange={handleChange} checked={experienceLevel === 'Mid-level'} /> Mid-level
            </label>
            <label>
              <input type="radio" name="experienceLevel" value="Senior-level" onChange={handleChange} checked={experienceLevel === 'Senior-level'} /> Senior-level
            </label>
          </div>
        </div>
        <div className="form-group">
          <label>Work Mode</label>
          <div>
            <label>
              <input type="radio" name="workMode" value="Offline" onChange={handleChange} checked={workMode === 'Offline'} /> Offline
            </label>
            <label>
              <input type="radio" name="workMode" value="Online" onChange={handleChange} checked={workMode === 'Online'} /> Online
            </label>
            <label>
              <input type="radio" name="workMode" value="Hybrid" onChange={handleChange} checked={workMode === 'Hybrid'} /> Hybrid
            </label>
          </div>
        </div>
        <button type="submit" className="action-button">Add Job</button> {/* Added action-button class */}
      </form>
    </div>
  );
};

export default AddJob;