require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8084;

// Import Routes
const jobsRouter = require('./routes/jobs');
const authRouter = require('./routes/auth');
const applicationRoutes = require('./routes/applications');
const userRoutes = require('./routes/users');
const selectedCandidatesRouter = require('./routes/selectedCandidates');
const paymentRoutes = require('./routes/payment');
const contactRouter = require('./routes/contact');

// Middleware
app.use(cors()); // Allow all origins
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/public', express.static(path.join(__dirname, 'public')));

console.log('Registering routes...');
// Use Routes
app.use('/api/jobs', jobsRouter);
app.use('/api/auth', authRouter);
app.use('/api/applications', applicationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/selected-candidates', selectedCandidatesRouter);
app.use('/api/payment', paymentRoutes);
app.use('/api/contact', contactRouter);

// Test Route for basic Express functionality
app.get('/test-root', (req, res) => {
  console.log('Test root route hit!');
  res.send('Test root successful');
});

// MongoDB Connection
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.error('FATAL ERROR: MONGO_URI is not defined in the environment variables. Please check your .env file.');
  process.exit(1); // Exit the process with a failure code
}

mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1); // Exit the process with a failure code
  });

// Basic Route
app.get('/', (req, res) => {
  res.send('Job Portal API is running');
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});