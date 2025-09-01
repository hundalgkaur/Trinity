import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    requirements: '',
    salary: '',
    jobType: 'Full-time',
    experienceLevel: 'Experienced',
    workMode: 'Offline',
  });

  const { title, company, location, description, requirements, salary, jobType, experienceLevel, workMode } = formData;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const res = await axios.get(`${API_BASE_URL}/api/jobs/${id}`, config);
        setFormData({
          title: res.data.title,
          company: res.data.company,
          location: res.data.location,
          description: res.data.description,
          requirements: res.data.requirements ? res.data.requirements.join(', ') : '', // Convert array to string
          salary: res.data.salary,
          jobType: res.data.jobType,
          experienceLevel: res.data.experienceLevel || [], // Ensure it's an array
          workMode: res.data.workMode || [], // Ensure it's an array
        });
        setLoading(false);
      } catch (err) {
        setError(err.message);
        console.error(`Error fetching job: ${err.message}`);
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckboxChange = (e) => {
    const { name, value, checked } = e.target;
    setFormData((prevFormData) => {
      const currentValues = prevFormData[name];
      if (checked) {
        return { ...prevFormData, [name]: [...currentValues, value] };
      } else {
        return { ...prevFormData, [name]: currentValues.filter((item) => item !== value) };
      }
    });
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

      await axios.patch(`http://localhost:5001/api/jobs/${id}`, jobData, config);
      console.log('Job updated successfully!');
      navigate('/jobs');
    } catch (err) {
      console.error(`Error updating job: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return <div className="container">Loading job...</div>;
  if (error) return <div className="container error-message">Error: {error}</div>;

  return (
    <div className="container">
      <h1>Edit Job</h1>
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
              <input type="checkbox" name="experienceLevel" value="Fresher" onChange={handleCheckboxChange} checked={experienceLevel.includes('Fresher')} /> Fresher
            </label>
            <label>
              <input type="checkbox" name="experienceLevel" value="0-2 Years" onChange={handleCheckboxChange} checked={experienceLevel.includes('0-2 Years')} /> 0-2 Years
            </label>
            <label>
              <input type="checkbox" name="experienceLevel" value="3-5 Years" onChange={handleCheckboxChange} checked={experienceLevel.includes('3-5 Years')} /> 3-5 Years
            </label>
            <label>
              <input type="checkbox" name="experienceLevel" value="5+ Years" onChange={handleCheckboxChange} checked={experienceLevel.includes('5+ Years')} /> 5+ Years
            </label>
            <label>
              <input type="checkbox" name="experienceLevel" value="Experienced" onChange={handleCheckboxChange} checked={experienceLevel.includes('Experienced')} /> Experienced
            </label>
          </div>
        </div>
        <div className="form-group">
          <label>Work Mode</label>
          <div>
            <label>
              <input type="checkbox" name="workMode" value="Offline" onChange={handleCheckboxChange} checked={workMode.includes('Offline')} /> Offline
            </label>
            <label>
              <input type="checkbox" name="workMode" value="Online" onChange={handleCheckboxChange} checked={workMode.includes('Online')} /> Online
            </label>
            <label>
              <input type="checkbox" name="workMode" value="Hybrid" onChange={handleCheckboxChange} checked={workMode.includes('Hybrid')} /> Hybrid
            </label>
          </div>
        </div>
        <button type="submit">Update Job</button>
      </form>
    </div>
  );
};

export default EditJob;
