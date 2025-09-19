const sendEmail = require('../utils/sendEmail');

// @desc    Send contact message
// @route   POST /api/contact
// @access  Public
exports.sendContactMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    const emailOptions = {
      from: `${name} <${email}>`,
      to: 'gkhundal00001@gmail.com',
      subject: `Contact Form: ${subject}`,
      html: `<p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Subject:</strong> ${subject}</p>
             <p><strong>Message:</strong> ${message}</p>`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`,
    };

    await sendEmail(emailOptions);

    res.status(200).json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Error sending contact message:', err);
    res.status(500).json({ message: 'Failed to send message.' });
  }
};
