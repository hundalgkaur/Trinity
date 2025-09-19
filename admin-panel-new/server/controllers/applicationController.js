const Application = require('../models/Application');
const sendEmail = require('../utils/sendEmail');
const SelectedCandidate = require('../models/SelectedCandidate'); // Import SelectedCandidate model

// @desc    Get all applications
// @route   GET /api/applications
// @access  Private/Admin
exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find().populate('job').populate('applicant');
    console.log('Applications from DB:', applications);
    res.json(applications);
  }
  catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get single application by ID
// @route   GET /api/applications/:id
// @access  Private/Admin
exports.getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('job').populate('applicant');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.json(application);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Create new application
// @route   POST /api/applications
// @access  Private
exports.createApplication = async (req, res) => {
  const { jobId, name, email, phone } = req.body;
  const applicant = req.user.id; // from protect middleware

  try {
    console.log('req.file:', req.file); // Log the req.file object
    let application = new Application({
      job: jobId,
      applicant,
      name,
      email,
      phone,
      resume: req.file ? req.file.path : ''
    });
    console.log('Application resume field before save:', application.resume); // Log the resume field before saving

    await application.save();

    // Populate the job and applicant fields
    application = await Application.findById(application._id).populate('job').populate('applicant');

    res.status(201).json(application);
  }
  catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get applications for logged in user
// @route   GET /api/applications/my
// @access  Private
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id }).populate('job');
    res.json(applications);
  }
  catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Confirm payment for an application
// @route   POST /api/applications/:id/confirm-payment
// @access  Private
exports.confirmPayment = async (req, res) => {
  const { transactionId } = req.body; // Only transactionId from frontend

  console.log('Received transactionId:', transactionId);

  try {
    let application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Ensure the logged-in user is the applicant of this application
    if (application.applicant.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to confirm payment for this application' });
    }

    // 1. Check if UTR is unique (not already used by another application)
    const existingApplicationWithUTR = await Application.findOne({ transactionId });
    if (existingApplicationWithUTR && existingApplicationWithUTR._id.toString() !== application._id.toString()) {
      return res.status(400).json({ message: 'UPI Transaction ID (UTR) already used.' });
    }

    // 2. Simulate verification with dummy function
    const paymentVerificationResult = await checkPaymentFromBankAPI(transactionId);

    if (paymentVerificationResult.status === 'success') {
      if (paymentVerificationResult.amount !== 750) {
        return res.status(400).json({ message: 'Incorrect amount paid. Payment amount must be 750 Rupees.' });
      }

      console.log('Application object before setting payment details:', application);
      application.paymentStatus = 'Success'; // Changed to 'Success' with capital S
      application.transactionId = transactionId;
      application.paidAmount = paymentVerificationResult.amount; // Store the verified amount
      console.log('Application object after setting payment details (before save):', application);

      try {
        await application.save();
        console.log('Application saved successfully!');
      } catch (saveErr) {
        console.error('Error saving application:', saveErr.message);
        return res.status(500).send('Error saving application');
      }

      res.json({ message: 'Payment successful!', application });

    } else if (paymentVerificationResult.status === 'failed') {
      application.paymentStatus = 'Failed';
      application.transactionId = transactionId; // Store the UTR even if failed
      try {
        await application.save();
        console.log('Application saved with Failed status!');
      } catch (saveErr) {
        console.error('Error saving application with Failed status:', saveErr.message);
        return res.status(500).send('Error saving application with Failed status');
      }
      return res.status(400).json({ message: 'Payment failed. Please try again.' });

    } else if (paymentVerificationResult.status === 'cancelled') {
      application.paymentStatus = 'Failed'; // Or 'Cancelled' if you add that enum
      application.transactionId = transactionId;
      try {
        await application.save();
        console.log('Application saved with Cancelled status!');
      } catch (saveErr) {
        console.error('Error saving application with Cancelled status:', saveErr.message);
        return res.status(500).send('Error saving application with Cancelled status');
      }
      return res.status(400).json({ message: 'Payment cancelled or not found.' });
    }

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Dummy function to simulate bank API call for payment verification
// In a real scenario, this would call a payment gateway API or a UPI verification service.
async function checkPaymentFromBankAPI(transactionId) {
  console.log(`Simulating bank API call for UTR: ${transactionId}`);
  // Simulate different scenarios based on transactionId for testing
  if (transactionId === 'SUCCESS750') {
    return { status: 'success', amount: 750 };
  } else if (transactionId === 'SUCCESS1') {
    return { status: 'success', amount: 1 }; // Simulate incorrect amount
  } else if (transactionId === 'FAILED') {
    return { status: 'failed', amount: 0 };
  } else if (transactionId === 'CANCELLED') {
    return { status: 'cancelled', amount: 0 };
  } else {
    // Default to success with correct amount for other UTRs
    return { status: 'success', amount: 750 };
  }
}

// @desc    Send interview email to applicant
// @route   POST /api/applications/:id/send-interview-email
// @access  Private/Admin
exports.sendInterviewEmail = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('job').populate('applicant');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (!application.applicant || !application.applicant.email) {
      return res.status(400).json({ message: 'Applicant email not found for this application' });
    }

    // Construct email content
    const subject = `Interview Invitation for ${application.job.title} at ${application.job.company}`;
    const message = `
      <p>Dear ${application.applicant.name},</p>
      <p>We are pleased to invite you for an interview for the position of <strong>${application.job.title}</strong> at <strong>${application.job.company}</strong>.</p>
      <p>Further details regarding the interview schedule and platform will be shared shortly.</p>
      <p>Best regards,</p>
      <p>Trinity Placements Team</p>
    `;

    try {
      await sendEmail({
        email: application.applicant.email,
        subject,
        message,
      });

      application.emailStatus = 'sent_interview_details';
      // Ensure resume field is retained
      application.markModified('resume'); // Mark resume as modified to ensure it's saved even if not changed
      console.log('Application object before save (sendInterviewEmail):', application);
      await application.save();

      res.json({ message: 'Interview email sent successfully and application status updated' });
    } catch (emailError) {
      console.error('Error sending email:', emailError);
      return res.status(500).json({ message: 'Error sending interview email' });
    }

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Schedule interview and send email
// @route   PATCH /api/applications/:id/schedule-interview
// @access  Private/Admin
exports.scheduleInterview = async (req, res) => {
  const { interviewDate, interviewTime, interviewLocationOrLink, interviewerName } = req.body;

  try {
    const application = await Application.findById(req.params.id).populate('job').populate('applicant');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (!application.applicant || !application.applicant.email) {
      return res.status(400).json({ message: 'Applicant email not found for this application' });
    }

    // Update application with interview details
    application.interviewDate = interviewDate;
    application.interviewTime = interviewTime;
    application.interviewLocationOrLink = interviewLocationOrLink;
    application.interviewerName = interviewerName;
    application.emailStatus = 'interview_scheduled_and_sent'; // New status

    // Ensure resume field is retained
    application.markModified('resume'); // Mark resume as modified to ensure it's saved even if not changed
    await application.save();

    // Construct email content with interview details
    const subject = `Interview Scheduled for ${application.job.title} at ${application.job.company}`;
    const message = `
      <p>Dear ${application.applicant.name},</p>
      <p>Your interview for the position of <strong>${application.job.title}</strong> at <strong>${application.job.company}</strong> has been scheduled.</p>
      <p><strong>Interview Date:</strong> ${new Date(interviewDate).toLocaleDateString()}</p>
      <p><strong>Interview Time:</strong> ${interviewTime}</p>
      <p><strong>Location/Link:</strong> ${interviewLocationOrLink}</p>
      <p><strong>Interviewer:</strong> ${interviewerName}</p>
      <p>Please be prepared for the interview. We look forward to speaking with you.</p>
      <p>Best regards,</p>
      <p>Trinity Placements Team</p>
    `;

    try {
      await sendEmail({
        email: application.applicant.email,
        subject,
        message,
      });

      res.json({ message: 'Interview scheduled and email sent successfully!' });
    } catch (emailError) {
      console.error('Error sending interview schedule email:', emailError);
      return res.status(500).json({ message: 'Error sending interview schedule email' });
    }

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Select an application and move to selected candidates
// @route   PATCH /api/applications/:id/select
// @access  Private/Admin
exports.selectApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('job').populate('applicant');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.selectionStatus === 'selected') {
      return res.status(400).json({ message: 'Application is already selected' });
    }

    // Create a new SelectedCandidate entry
    const selectedCandidate = new SelectedCandidate({
      application: application._id,
      job: application.job._id, // Store job ID
      applicant: application.applicant._id, // Store applicant ID
      name: application.name,
      email: application.email,
      phone: application.phone,
      selectedDate: Date.now(), // Set selected date
      paymentToCandidateStatus: 'pending', // New field: Trinity's payment status to candidate
      trinityFee: null, // Initialize trinityFee
    });

    await selectedCandidate.save();

    // Update the application's selection status
    application.selectionStatus = 'selected';
    await application.save();

    res.status(200).json({ message: 'Application selected and moved to selected candidates', selectedCandidate });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};