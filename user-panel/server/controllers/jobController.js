const Job = require('../models/Job');

// @desc    Get all jobs with search and filter
// @route   GET /api/jobs
// @access  Public
exports.getJobs = async (req, res) => {
  try {
    const { keyword, location, jobType } = req.query;
    let query = {};

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { company: { $regex: keyword, $options: 'i' } },
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (jobType) {
      query.jobType = jobType;
    }

    const jobs = await Job.find(query);
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get a single job
// @route   GET /api/jobs/:id
// @access  Public
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('employer', 'username email');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Create a new job (Employer only)
// @route   POST /api/jobs
// @access  Private/Employer
exports.createJob = async (req, res) => {
  const { title, company, location, description, requirements, salary, jobType, experienceLevel, workMode } = req.body;

  try {
    const job = new Job({
      title,
      company,
      location,
      description,
      requirements,
      salary,
      jobType,
      experienceLevel, // Added
      workMode,        // Added
      employer: req.user.id, // Set employer to the authenticated user's ID
    });

    const newJob = await job.save();
    res.status(201).json(newJob);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Update a job (Employer only, and only their own jobs)
// @route   PATCH /api/jobs/:id
// @access  Private/Employer
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Ensure the logged-in user is the employer of this job
    if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    if (req.body.title != null) job.title = req.body.title;
    if (req.body.company != null) job.company = req.body.company;
    if (req.body.location != null) job.location = req.body.location;
    if (req.body.description != null) job.description = req.body.description;
    if (req.body.requirements != null) job.requirements = req.body.requirements;
    if (req.body.salary != null) job.salary = req.body.salary;
    if (req.body.jobType != null) job.jobType = req.body.jobType;
    if (req.body.experienceLevel != null) job.experienceLevel = req.body.experienceLevel; // Added
    if (req.body.workMode != null) job.workMode = req.body.workMode;                     // Added

    const updatedJob = await job.save();
    res.json(updatedJob);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Delete a job (Employer only, and only their own jobs)
// @route   DELETE /api/jobs/:id
// @access  Private/Employer
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Ensure the logged-in user is the employer of this job
    if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await job.deleteOne();
    res.json({ message: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get jobs posted by the authenticated employer
// @route   GET /api/jobs/employer/my-jobs
// @access  Private/Employer
exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user.id });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get job statistics (e.g., count by jobType)
// @route   GET /api/jobs/stats
// @access  Private/Employer, Admin
exports.getJobStats = async (req, res) => {
  try {
    let matchQuery = {};

    // If the user is an employer, only show stats for their jobs
    if (req.user.role === 'employer') {
      matchQuery.employer = req.user.id;
    }

    const stats = await Job.aggregate([
      {
        $match: matchQuery,
      },
      {
        $group: {
          _id: '$jobType',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.json(stats);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: err.message });
  }
};