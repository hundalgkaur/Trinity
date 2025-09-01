const SelectedCandidate = require('../models/SelectedCandidate');
const Application = require('../models/Application'); // Import Application model

// @desc    Get all selected candidates
// @route   GET /api/selected-candidates
// @access  Private/Admin
exports.getAllSelectedCandidates = async (req, res) => {
  try {
    const selectedCandidates = await SelectedCandidate.find().populate({
      path: 'application',
      populate: [{
        path: 'job'
      }, {
        path: 'applicant',
        select: '-password' // Exclude password from applicant details
      }]
    });
    res.json(selectedCandidates);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get a single selected candidate by ID
// @route   GET /api/selected-candidates/:id
// @access  Private/Admin
exports.getSelectedCandidateById = async (req, res) => {
  try {
    const selectedCandidate = await SelectedCandidate.findById(req.params.id).populate({
      path: 'application',
      populate: [{
        path: 'job'
      }, {
        path: 'applicant',
        select: '-password'
      }]
    });

    if (!selectedCandidate) {
      return res.status(404).json({ message: 'Selected candidate not found' });
    }
    res.json(selectedCandidate);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get a selected candidate by application ID
// @route   GET /api/selected-candidates/application/:appId
// @access  Private/Admin
exports.getSelectedCandidateByApplicationId = async (req, res) => {
  try {
    const selectedCandidate = await SelectedCandidate.findOne({ application: req.params.appId })
      .populate({
        path: 'application',
        populate: [{
          path: 'job'
        }, {
          path: 'applicant',
          select: '-password'
        }]
      });

    if (!selectedCandidate) {
      return res.status(404).json({ message: 'Selected candidate not found for this application ID' });
    }
    res.json(selectedCandidate);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Update selected candidate details (salary, joining date, status)
// @route   PATCH /api/selected-candidates/:id
// @access  Private/Admin
exports.updateSelectedCandidate = async (req, res) => {
  const { fullSalary, halfSalary, joiningDate, status, paymentToCandidateStatus, trinityFee } = req.body;

  try {
    let selectedCandidate = await SelectedCandidate.findById(req.params.id);

    if (!selectedCandidate) {
      console.error('updateSelectedCandidate: Selected candidate not found for ID:', req.params.id);
      return res.status(404).json({ message: 'Selected candidate not found' });
    }

    console.log('updateSelectedCandidate: Received data:', req.body);
    console.log('updateSelectedCandidate: Current candidate data:', selectedCandidate);

    if (fullSalary !== undefined) selectedCandidate.fullSalary = fullSalary;
    if (halfSalary !== undefined) selectedCandidate.halfSalary = halfSalary;
    if (joiningDate !== undefined) selectedCandidate.joiningDate = joiningDate;
    if (status !== undefined) selectedCandidate.status = status;
    if (paymentToCandidateStatus !== undefined) selectedCandidate.paymentToCandidateStatus = paymentToCandidateStatus;
    if (trinityFee !== undefined) selectedCandidate.trinityFee = trinityFee;

    console.log('updateSelectedCandidate: Candidate data before save:', selectedCandidate);
    await selectedCandidate.save();
    console.log('updateSelectedCandidate: Candidate data saved successfully.');
    res.json({ message: 'Selected candidate updated successfully', selectedCandidate });
  } catch (err) {
    console.error('updateSelectedCandidate: Error during save:', err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete a selected candidate
// @route   DELETE /api/selected-candidates/:id
// @access  Private/Admin
exports.deleteSelectedCandidate = async (req, res) => {
  try {
    const selectedCandidate = await SelectedCandidate.findById(req.params.id);

    if (!selectedCandidate) {
      return res.status(404).json({ message: 'Selected candidate not found' });
    }

    await selectedCandidate.deleteOne();
    res.json({ message: 'Selected candidate removed successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Create a new selected candidate from form data
// @route   POST /api/selected-candidates
// @access  Private/Admin
exports.createSelectedCandidateFromForm = async (req, res) => {
  const { applicationId, fullSalary, halfSalary, joiningDate, trinityFee } = req.body;

  try {
    const application = await Application.findById(applicationId).populate('job').populate('applicant');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.selectionStatus === 'selected') {
      return res.status(400).json({ message: 'Application is already selected' });
    }

    const selectedCandidate = new SelectedCandidate({
      application: application._id,
      job: application.job._id,
      applicant: application.applicant._id,
      name: application.name,
      email: application.email,
      phone: application.phone,
      selectedDate: Date.now(),
      fullSalary: fullSalary,
      halfSalary: halfSalary,
      joiningDate: joiningDate,
      trinityFee: trinityFee,
      paymentToCandidateStatus: 'pending', // Default status
    });

    await selectedCandidate.save();

    // Update the original application's selection status
    application.selectionStatus = 'selected';
    await application.save();

    res.status(201).json({ message: 'Selected candidate created successfully', selectedCandidate });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
