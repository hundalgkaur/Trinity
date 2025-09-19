const nodemailer = require('nodemailer');

exports.sendContactEmail = async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Assuming the recipient email is fixed for contact messages
  const recipientEmail = 'gkhundal00001@gmail.com'; // The admin's email

  try {
    console.log('Attempting to send contact email...');
    console.log('Recipient:', recipientEmail);
    console.log('Sender (from form):', email);
    console.log('Subject:', subject);

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD
      }
    });

    const mailOptions = {
      from: `"${name}" <${email}>`, // Sender is the user who filled the form
      to: recipientEmail,
      subject: `Contact Form: ${subject}`,
      html: `
        <p>You have a new contact message from your website.</p>
        <h3>Contact Details</h3>
        <ul>
          <li>Name: ${name}</li>
          <li>Email: ${email}</li>
          <li>Subject: ${subject}</li>
        </ul>
        <h3>Message</h3>
        <p>${message}</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));

    res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error sending contact email:', error);
    console.error('Error details:', error.response);
    res.status(500).json({ success: false, message: 'Failed to send message.' });
  }
};