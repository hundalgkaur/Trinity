const SelectedCandidate = require('../models/SelectedCandidate');

// @desc    Get a selected candidate by application ID
// @route   GET /api/selected-candidates/application/:appId
// @access  Private (Admin only)
exports.getSelectedCandidateByApplicationId = async (req, res) => {
  try {
    const selectedCandidate = await SelectedCandidate.findOne({ application: req.params.appId })
      .populate('application')
      .populate('job', 'title company')
      .populate('applicant', 'username email');

    if (!selectedCandidate) {
      return res.status(404).json({ msg: 'Selected candidate not found for this application ID' });
    }
    res.json(selectedCandidate);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all selected candidates
// @route   GET /api/selected-candidates
// @access  Private (Admin only)
exports.getAllSelectedCandidates = async (req, res) => {
  try {
    const selectedCandidates = await SelectedCandidate.find()
      .populate('application')
      .populate('job', 'title company')
      .populate('applicant', 'username email');
    res.json(selectedCandidates);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get a single selected candidate by ID
// @route   GET /api/selected-candidates/:id
// @access  Private (Admin only)
exports.getSelectedCandidateById = async (req, res) => {
  try {
    const selectedCandidate = await SelectedCandidate.findById(req.params.id)
      .populate('application')
      .populate('job', 'title company')
      .populate('applicant', 'username email');

    if (!selectedCandidate) {
      return res.status(404).json({ msg: 'Selected candidate not found' });
    }
    res.json(selectedCandidate);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Update selected candidate details (salary, joining date, status)
// @route   PATCH /api/selected-candidates/:id
// @access  Private (Admin only)
exports.updateSelectedCandidate = async (req, res) => {
  const { fullSalary, halfSalary, joiningDate, status } = req.body;

  try {
    let selectedCandidate = await SelectedCandidate.findById(req.params.id);

    if (!selectedCandidate) {
      return res.status(404).json({ msg: 'Selected candidate not found' });
    }

    if (fullSalary !== undefined) selectedCandidate.fullSalary = fullSalary;
    if (halfSalary !== undefined) selectedCandidate.halfSalary = halfSalary;
    if (joiningDate !== undefined) selectedCandidate.joiningDate = joiningDate;
    if (status !== undefined) selectedCandidate.status = status;

    await selectedCandidate.save();
    res.json(selectedCandidate);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};