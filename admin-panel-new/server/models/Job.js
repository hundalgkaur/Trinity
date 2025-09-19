const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  salary: {
    type: String,
    default: 'Negotiable'
  },
  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Internship'],
    default: 'Full-time'
  },
  experienceLevel: {
    type: [String], // Changed to array of strings
    enum: ['Entry-level', 'Mid-level', 'Senior-level', 'Fresher', '0-2 Years', '3-5 Years', '5+ Years', 'Experienced'], // Expanded enum for frontend checkboxes
    default: ['Entry-level'] // Default to array
  },
  workMode: {
    type: [String], // Array of strings
    enum: ['Offline', 'Online', 'Hybrid'],
    default: ['Offline'] // Default to array
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Job', JobSchema);
