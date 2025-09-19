const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  company: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirements: {
    type: [String],
    default: [],
  },
  salary: {
    type: String,
    trim: true,
  },
  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Internship'],
    required: true
  },
  experienceLevel: {
    type: [String], // Changed to array of strings
    enum: ['Fresher', '0-2 Years', '3-5 Years', '5+ Years', 'Experienced'], // Expanded options
    default: ['Experienced'] // Default to Experienced if not specified
  },
  workMode: {
    type: [String], // Changed to array of strings
    enum: ['Online', 'Offline', 'Hybrid'],
    default: ['Offline'] // Default to Offline if not specified
  },
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  postedDate: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Job', jobSchema);
