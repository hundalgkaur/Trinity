const Application = require('../models/Application');
const User = require('../models/User');
const Job = require('../models/Job');

// @desc    Create a new application
// @route   POST /api/applications
// @access  Private (Jobseeker)
exports.createApplication = async (req, res) => {
  console.log('--- NEW APPLICATION REQUEST ---');
  try {
    console.log('STEP 1: Receiving request data...');
    const { jobId, name, email, phone } = req.body;
    const resumePath = req.file ? req.file.path.replace(/\\/g, '/') : null;
    console.log('STEP 1 SUCCESS: Data received:', { jobId, name, email, phone, resumePath });

    console.log('STEP 2: Validating input...');
    if (!jobId || !name || !email || !phone || !resumePath) {
      console.log('STEP 2 FAILED: Missing required fields.');
      return res.status(400).json({ message: 'Please fill all required fields and upload a resume.' });
    }
    console.log('STEP 2 SUCCESS: Input is valid.');

    console.log('STEP 3: Checking if job exists...');
    const job = await Job.findById(jobId);
    if (!job) {
      console.log('STEP 3 FAILED: Job not found with ID:', jobId);
      return res.status(404).json({ message: 'Job not found.' });
    }
    console.log('STEP 3 SUCCESS: Job found.');

    console.log('STEP 4: Checking if user exists...');
    let applicantUser = await User.findOne({ email });
    if (!applicantUser) {
      console.log('STEP 4 FAILED: User not found with email:', email);
      return res.status(400).json({ message: 'Applicant user not found. Please register first.' });
    }
    console.log('STEP 4 SUCCESS: User found.');

    console.log('STEP 5: Creating new application object...');
    const application = new Application({
      job: jobId,
      applicant: applicantUser._id,
      name: name,
      email: email,
      phone: phone,
      resume: resumePath,
    });
    console.log('STEP 5 SUCCESS: Application object created.');

    console.log('STEP 6: Saving application to database...');
    await application.save();
    console.log('STEP 6 SUCCESS: Application saved to database.');

    console.log('--- APPLICATION REQUEST SUCCESS ---');
    res.status(201).json(application);

  } catch (err) {
    console.log('---!! APPLICATION REQUEST FAILED !!---');
    console.error('ERROR DETAILS:', err);
    res.status(500).send('Server Error');
  }
};

// @desc    Confirm payment for an application
// @route   POST /api/applications/:id/confirm-payment
// @access  Private
exports.confirmPayment = async (req, res) => {
  const { transactionId } = req.body; // Only transactionId from frontend

  console.log('Received transactionId:', transactionId);

  console.log('req.user:', req.user);
  console.log('req.user.id:', req.user ? req.user.id : 'undefined');

  try {
    let application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    console.log('Application applicant ID:', application.applicant.toString());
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
      application.paymentStatus = 'success';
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
      application.paymentStatus = 'failed';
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
      application.paymentStatus = 'failed';
      try {
        await application.save();
        console.log('Application saved with Cancelled status!');
      } catch (saveErr) {
        console.error('Error saving application with Cancelled status:', saveErr.message);
        return res.status(500).send('Error saving application with Cancelled status');
      }
      return res.json({ message: 'Payment cancelled or not found.' });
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

// Placeholder for getApplications
exports.getApplications = async (req, res) => {
  res.status(501).json({ message: 'Not Implemented: getApplications' });
};

// Placeholder for getApplicationById
exports.getApplicationById = async (req, res) => {
  res.status(501).json({ message: 'Not Implemented: getApplicationById' });
};

// Placeholder for createSelectedCandidate
exports.createSelectedCandidate = async (req, res) => {
  res.status(501).json({ message: 'Not Implemented: createSelectedCandidate' });
};

// Placeholder for getMyApplications
exports.getMyApplications = async (req, res) => {
  console.log('getMyApplications controller called');
  try {
    const applications = await Application.find({ applicant: req.user.id }).populate('job', 'title company location description');
    res.json(applications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete an application
// @route   DELETE /api/applications/:id
// @access  Private
exports.deleteApplication = async (req, res) => {
  console.log('deleteApplication controller called');
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Make sure user owns the application
    if (application.applicant.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await application.deleteOne();

    res.json({ message: 'Application removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};