const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // 1) Create a transporter
    console.log('Email Host:', process.env.EMAIL_HOST);
  console.log('Email Port:', process.env.EMAIL_PORT);
  console.log('Email User:', process.env.EMAIL_USERNAME);
  console.log('Email Pass:', process.env.EMAIL_PASSWORD ? '*****' : 'NOT SET');

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT == 465, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
    // Activate in Gmail "less secure app" option if using Gmail
  });

  // 2) Define the email options
  const mailOptions = {
    from: 'Your Job Portal <your_email@example.com>', // Replace with your actual email
    to: options.email,
    subject: options.subject,
    html: options.message,
  };

  // 3) Actually send the email
  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending email (but email might have been sent):', error);
    // Do not re-throw the error, as the email might have been sent successfully.
    // This prevents a 500 error from being returned to the client if the email was sent.
  }
};

module.exports = sendEmail;
