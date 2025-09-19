import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Trinity Placements. All rights reserved.</p>
        <div className="social-links">
          <a href="#" target="_blank" rel="noopener noreferrer"><i className="material-icons">facebook</i></a>
          <a href="#" target="_blank" rel="noopener noreferrer"><i className="material-icons">whatshot</i></a>
          <a href="#" target="_blank" rel="noopener noreferrer"><i className="material-icons">linkedin</i></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;