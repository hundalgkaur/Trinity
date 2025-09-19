const mongoose = require('mongoose');

const SelectedCandidateSchema = new mongoose.Schema({
  application: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
    required: true,
    unique: true, // Ensure one entry per application
  },
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
  },
  selectedDate: {
    type: Date,
    default: Date.now,
  },
  fullSalary: {
    type: String,
  },
  halfSalary: {
    type: String,
  },
  joiningDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['collected', 'not_collected'],
    default: 'not_collected',
  },
  // You can add more fields here if needed, e.g., interview_notes, offer_status
});

module.exports = mongoose.model('SelectedCandidate', SelectedCandidateSchema);
