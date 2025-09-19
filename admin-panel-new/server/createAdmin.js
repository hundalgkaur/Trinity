const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const MONGO_URI = 'mongodb://localhost:27017/trinity';

const createAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    const newUser = new User({
      name: 'New Admin',
      email: 'gkhundal0001@gmail.com',
      password: password,
      role: 'admin'
    });

    await newUser.save();

    console.log('New admin user created successfully!');
    mongoose.connection.close();
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

createAdmin();
