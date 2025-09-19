
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover Your Next Career Opportunity</h1>
          <p>Find the perfect job that aligns with your skills and aspirations. Your future starts here.</p>
          <Link to="/jobs" className="btn-primary"><i className="material-icons">search</i> Explore Jobs</Link>
        </div>
      </section>

      {/* Featured Job Categories/Listings (Simplified) */}
      <section className="featured-jobs-section container">
        <h2>Featured Job Categories</h2>
        <p>Explore popular job categories and find roles that match your expertise.</p>
        <div className="category-grid">
          <div className="category-card">
            <i className="material-icons">web</i>
            <h3>Web Development</h3>
            <p>Roles for front-end, back-end, and full-stack developers.</p>
          </div>
          <div className="category-card">
            <i className="material-icons">account_balance</i>
            <h3>Finance & Accounting</h3>
            <p>Opportunities in financial analysis, auditing, and bookkeeping.</p>
          </div>
          <div className="category-card">
            <i className="material-icons">local_hospital</i>
            <h3>Healthcare Professionals</h3>
            <p>Positions for nurses, doctors, and allied health specialists.</p>
          </div>
          <div className="category-card">
            <i className="material-icons">campaign</i>
            <h3>Marketing & Sales</h3>
            <p>Careers in digital marketing, sales management, and brand strategy.</p>
          </div>
          <div className="category-card">
            <i className="material-icons">computer</i>
            <h3>IT & Networking</h3>
            <p>Jobs in cybersecurity, network administration, and system analysis.</p>
          </div>
          <div className="category-card">
            <i className="material-icons">palette</i>
            <h3>Creative & Design</h3>
            <p>Roles for graphic designers, UX/UI specialists, and content creators.</p>
          </div>
        </div>
        <Link to="/jobs" className="btn-secondary"><i className="material-icons">arrow_forward</i> View All Jobs</Link>
      </section>

      {/* For Companies Section */}
      <section className="for-companies-section">
        <div className="container">
          <h2>We Help Companies Find Top Talent</h2>
          <p>Streamline your recruitment process and connect with qualified candidates who are ready to make an impact.</p>
          <Link to="/employer/dashboard" className="btn-primary"><i className="material-icons">business</i> Post a Job</Link>
        </div>
      </section>

      {/* Why We Are Different Section */}
      <section className="why-different-section container">
        <h2>Why Choose Our Job Portal?</h2>
        <div className="features-grid">
          <div className="feature-item">
            <i className="material-icons">sync</i>
            <h3>Efficient Matching</h3>
            <p>Our advanced algorithms connect you with the most relevant opportunities or candidates quickly.</p>
          </div>
          <div className="feature-item">
            <i className="material-icons">support_agent</i>
            <h3>Professional Support</h3>
            <p>Benefit from our dedicated support team and expert resources throughout your journey.</p>
          </div>
          <div className="feature-item">
            <i className="material-icons">diversity_3</i>
            <h3>Diverse Opportunities</h3>
            <p>Access a wide array of roles across various industries and company sizes.</p>
          </div>
          <div className="feature-item">
            <i className="material-icons">sentiment_satisfied_alt</i>
            <h3>User-Friendly Experience</h3>
            <p>Navigate our platform with ease, designed for simplicity and effectiveness.</p>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <section className="newsletter-section">
        <div className="container">
          <h2>Stay Updated with Latest Opportunities</h2>
          <p>Subscribe to our newsletter to receive job alerts, career tips, and industry insights directly in your inbox.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email address" required />
            <button type="submit" className="btn-primary"><i className="material-icons">send</i> Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;
