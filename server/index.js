const path = require('path');
require('dotenv').config();
console.log('JWT_SECRET from index.js:', process.env.JWT_SECRET);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const MONGO_URI = 'mongodb://localhost:27017/trinity';

mongoose.set('strictQuery', true);
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5001;

// Import Routes (moved after JWT_SECRET is set)
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const jobRoutes = require('./routes/jobs');
const applicationRoutes = require('./routes/applications');
const selectedCandidateRoutes = require('./routes/selectedCandidates');
const paymentRoutes = require('./routes/payment'); // New Import

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/selected-candidates', selectedCandidateRoutes);
app.use('/api/payment', paymentRoutes); // New Route

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));