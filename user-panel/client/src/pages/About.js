
import React from 'react';

function About() {
  return (
    <div className="container about-page">
      <div className="page-header">
        <div className="header-content">
          <i className="material-icons header-icon">info</i>
          <div className="header-text">
            <h1>About Our Job Portal</h1>
            <p>Learn more about our mission and vision</p>
          </div>
        </div>
      </div>

      <section className="about-hero">
        <p>Welcome to our Job Portal, a rapidly expanding platform dedicated to revolutionizing the way talent connects with opportunity. We specialize in providing premium placement services, striving to create a seamless and efficient experience for both job seekers and employers.</p>
      </section>

      <section className="about-mission-vision">
        <div className="mission-card">
          <i className="material-icons">flag</i>
          <h2>Our Mission</h2>
          <p>Our core mission is to empower individuals in their career journeys and enable companies to build exceptional teams. We are committed to delivering high-quality recruitment and talent acquisition solutions that drive success for all parties involved.</p>
        </div>
        <div className="vision-card">
          <i className="material-icons">visibility</i>
          <h2>Our Vision</h2>
          <p>We envision becoming a leading national and international human resource service provider, recognized as the preferred recruitment partner for businesses and the go-to platform for job seekers. We aim to foster a dynamic ecosystem where talent thrives and organizations flourish.</p>
        </div>
      </section>

      <section className="about-what-we-do">
        <h2>What We Do</h2>
        <p>We act as a vital bridge, connecting ambitious individuals with their ideal career paths and assisting companies in discovering the perfect talent to fuel their growth. Our platform features a diverse array of job openings across numerous sectors and locations, catering to a wide range of skills and experiences.</p>
        <div className="what-we-do-points">
          <div className="point-item">
            <i className="material-icons">person_search</i>
            <h3>For Job Seekers</h3>
            <p>We help you navigate the job market, offering access to exclusive opportunities and tools to enhance your job search.</p>
          </div>
          <div className="point-item">
            <i className="material-icons">business_center</i>
            <h3>For Employers</h3>
            <p>We streamline your hiring process, providing access to a curated pool of qualified candidates and efficient recruitment solutions.</p>
          </div>
        </div>
      </section>

      <section className="about-commitment">
        <h2>Our Commitment</h2>
        <p>We are dedicated to integrity, excellence, and innovation. Our team is passionate about making a positive impact on careers and businesses by facilitating meaningful connections and fostering professional growth. Join us in building a brighter future, one successful placement at a time.</p>
      </section>
    </div>
  );
}

export default About;
