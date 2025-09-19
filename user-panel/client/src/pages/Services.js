
import React from 'react';

function Services() {
  return (
    <div className="container services-page">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">design_services</i>
          <div className="header-text">
            <h1>Our Comprehensive Services</h1>
            <p>Bridging talent with opportunity</p>
          </div>
        </div>
      </div>

      <p className="services-intro">At our Job Portal, we are dedicated to bridging the gap between exceptional talent and leading organizations. We offer a suite of services designed to empower both job seekers and employers in their pursuit of success.</p>

      <div className="services-grid">
        <div className="service-category-card">
          <h2>For Job Seekers: Your Career Journey Starts Here</h2>
          <p>We understand that finding the right job is a pivotal step in your career. Our services for job seekers include:</p>
          <ul className="service-features-list">
            <li>
              <h3><i className="material-icons">work</i> Extensive Job Listings</h3>
              <p>Access a diverse range of opportunities from various industries, including exciting roles in innovative startups.</p>
            </li>
            <li>
              <h3><i className="material-icons">person_search</i> Personalized Job Matching</h3>
              <p>Our intelligent algorithms help connect you with positions that align with your skills, experience, and career aspirations.</p>
            </li>
            <li>
              <h3><i className="material-icons">description</i> Resume and Profile Enhancement</h3>
              <p>Resources and tips to help you craft compelling resumes and professional profiles that stand out to potential employers.</p>
            </li>
            <li>
              <h3><i className="material-icons">track_changes</i> Application Tracking</h3>
              <p>Easily manage and monitor the status of your job applications all in one place.</p>
            </li>
          </ul>
        </div>

        <div className="service-category-card">
          <h2>For Employers: Finding Your Next Great Hire</h2>
          <p>Recruiting top talent is crucial for business growth. We provide employers with robust solutions to streamline their hiring process:</p>
          <ul className="service-features-list">
            <li>
              <h3><i className="material-icons">groups</i> Access to a Qualified Talent Pool</h3>
              <p>Connect with a vast network of pre-screened and highly motivated professionals.</p>
            </li>
            <li>
              <h3><i className="material-icons">post_add</i> Efficient Job Posting</h3>
              <p>Quickly and easily post your job openings to reach a targeted audience of relevant candidates.</p>
            </li>
            <li>
              <h3><i className="material-icons">manage_accounts</i> Applicant Management System</h3>
              <p>Tools to review, track, and manage applications efficiently, from initial submission to final selection.</p>
            </li>
            <li>
              <h3><i className="material-icons">support</i> Strategic Recruitment Support</h3>
              <p>Beyond listings, we offer insights and support to help you define your hiring needs and attract the best candidates.</p>
            </li>
          </ul>
        </div>

        <div className="service-category-card">
          <h2>Beyond Placement: Human Capital Development</h2>
          <p>We believe in fostering long-term success. Our broader human capital services aim to enhance organizational capabilities:</p>
          <ul className="service-features-list">
            <li>
              <h3><i className="material-icons">psychology</i> Competency Framework Development</h3>
              <p>Assisting companies in defining and building essential skills and capabilities within their workforce.</p>
            </li>
            <li>
              <h3><i className="material-icons">school</i> Training and Development Programs</h3>
              <p>Connecting organizations with resources for employee training to boost productivity and foster continuous learning.</p>
            </li>
            <li>
              <h3><i className="material-icons">lightbulb</i> Talent Strategy Consulting</h3>
              <p>Providing expert advice on talent acquisition, retention, and development strategies to build a resilient workforce.</p>
            </li>
          </ul>
        </div>
      </div>

      <p className="services-outro">Our commitment is to facilitate meaningful connections that lead to successful careers and thriving businesses. Explore our services today and take the next step towards your goals.</p>
    </div>
  );
}

export default Services;
