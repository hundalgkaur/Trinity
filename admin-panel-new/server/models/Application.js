const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Assuming users can apply, so linking to User model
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
  paymentStatus: {
    type: String,
    enum: ['pending', 'success', 'failed'],
    default: 'pending',
  },
  emailStatus: {
    type: String,
    enum: ['not_sent', 'sent_payment_confirmation', 'sent_interview_details', 'interview_scheduled_and_sent'],
    default: 'not_sent',
  },
  appliedDate: {
    type: Date,
    default: Date.now,
  },
  resume: {
    type: String, // Path to the uploaded resume/CV
  },
  selectionStatus: {
    type: String,
    enum: ['pending', 'selected', 'not_selected'],
    default: 'pending',
  },
  interviewDate: {
    type: Date,
  },
  interviewTime: {
    type: String,
  },
  interviewLocationOrLink: {
    type: String,
  },
  interviewerName: {
    type: String,
  },
  transactionId: { // This will store the actual transaction ID from the user
    type: String,
    trim: true
  },
  paidAmount: { // New field for the amount paid by the user
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Application', ApplicationSchema);