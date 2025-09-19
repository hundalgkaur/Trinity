const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config({ path: './.env' });

const MONGO_URI = process.env.MONGO_URI;

const renameUserPhoneField = async () => {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected');

    const result = await User.updateMany(
      { phoneNumber: { $exists: true } }, // Find documents where phoneNumber exists
      { $rename: { 'phoneNumber': 'phone' } } // Rename phoneNumber to phone
    );

    console.log(`Renamed ${result.nModified} documents.`);
  } catch (error) {
    console.error('Error renaming phone field:', error);
  } finally {
    mongoose.disconnect();
    console.log('MongoDB disconnected');
  }
};

renameUserPhoneField();
