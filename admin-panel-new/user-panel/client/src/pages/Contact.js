import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../components/AuthContext';
import API_BASE_URL from '../config';
import './Contact.css';

function Contact() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    message: '',
  });
  const [message, setMessage] = useState('');

  // Remove the useEffect that updates formData based on user, as it's now initialized correctly
  // useEffect(() => {
  //   if (user) {
  //     setFormData(prev => ({ ...prev, name: user.name, email: user.email }));
  //   }
  // }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.post(`${API_BASE_URL}/api/contact/`, formData);
      setMessage(res.data.message);
      setFormData(prev => ({ ...prev, subject: '', message: '' }));
    } catch (err) {
      console.error('Error sending contact message:', err);
      if (err.response) {
        console.error('Error response data:', err.response.data);
        console.error('Error response status:', err.response.status);
        console.error('Error response headers:', err.response.headers);
        setMessage(err.response.data.message || `Failed to send message. Status: ${err.response.status}`);
      } else if (err.request) {
        console.error('Error request:', err.request);
        setMessage('Failed to send message. No response from server.');
      } else {
        console.error('Error message:', err.message);
        setMessage(`Failed to send message: ${err.message}`);
      }
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">contact_mail</i>
          <div className="header-text">
            <h1>Contact Us</h1>
            <p>Get in touch with our support team</p>
          </div>
        </div>
      </div>

      <div className="contact-content">
        <div className="contact-info-card">
          <h2>Our Details</h2>
          <div className="info-item">
            <i className="material-icons">location_on</i>
            <span>62-63 Green Avenue Opposite Shahzada Nand College, Amritsar.</span>
          </div>

          <div className="info-item">
            <i className="material-icons">phone</i>
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="info-item">
            <i className="material-icons">email</i>
            <span>info@trinityplacements.com</span>
          </div>
          <div className="info-item">
            <i className="material-icons">schedule</i>
            <span>Mon - Fri: 9:00 AM - 5:00 PM</span>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="input-group">
              <i className="material-icons">person</i>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                disabled={!!user}
              />
            </div>
            <div className="input-group">
              <i className="material-icons">email</i>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                disabled={!!user}
              />
            </div>
            <div className="input-group">
              <i className="material-icons">subject</i>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
              />
            </div>
            <div className="input-group">
              <i className="material-icons">message</i>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="5"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-primary">
              <i className="material-icons">send</i> Send Message
            </button>
          </form>
          {message && (
            <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;