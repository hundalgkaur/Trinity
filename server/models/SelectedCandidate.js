const mongoose = require('mongoose');

const SelectedCandidateSchema = new mongoose.Schema({
  application: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
    required: true,
    unique: true // An application can only be selected once
  },
  interviewDate: {
    type: Date,
    required: false // Optional, if interview is not yet scheduled
  },
  feedback: {
    type: String,
    required: false
  },
  status: {
    type: String,
    enum: ['Pending Interview', 'Interview Scheduled', 'Interviewed', 'Hired', 'Rejected'],
    default: 'Pending Interview'
  },
  fullSalary: {
    type: Number,
  },
  halfSalary: {
    type: Number,
  },
  joiningDate: {
    type: Date,
  },
  paymentToCandidateStatus: {
    type: String,
    enum: ['pending', 'paid'],
    default: 'pending',
  },
  trinityFee: {
    type: Number,
  },
  selectedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('SelectedCandidate', SelectedCandidateSchema);
