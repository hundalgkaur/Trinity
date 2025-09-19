const mongoose = require('mongoose');
const Application = require('./models/Application');
require('dotenv').config({ path: './.env' });

const MONGO_URI = process.env.MONGO_URI;

const updateResumePaths = async () => {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected');

    const applications = await Application.find({ resume: { $regex: /\\/ } });
    console.log(`Found ${applications.length} applications with backslashes in the resume path.`);

    for (const app of applications) {
      app.resume = app.resume.replace(/\\/g, '/');
      await app.save();
      console.log(`Updated application ${app._id}`);
    }

    console.log('All applications have been updated.');
  } catch (error) {
    console.error('Error updating resume paths:', error);
  } finally {
    mongoose.disconnect();
    console.log('MongoDB disconnected');
  }
};

updateResumePaths();