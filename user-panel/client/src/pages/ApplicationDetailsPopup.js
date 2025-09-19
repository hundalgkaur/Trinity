import React from 'react';
import './ApplicationDetailsPopup.css';
import { useTheme } from '../contexts/ThemeContext';

const ApplicationDetailsPopup = ({ application, onClose, onDelete }) => {
  const { theme } = useTheme();

  if (!application) return null;

  console.log('Application in popup:', application);

  return (
    <div className={`popup-overlay ${theme}`}>
      <div className="popup-content">
        <button className="close-button" onClick={onClose}>X</button>
        <h2>{application.job.title}</h2>
        <p><strong>Company:</strong> {application.job.company}</p>
        <p><strong>Location:</strong> {application.job.location}</p>
        <p><strong>Description:</strong> {application.job.description}</p>
        <p><strong>Applied Date:</strong> {new Date(application.appliedDate).toLocaleDateString()}</p>
        <button className="delete-button" onClick={() => onDelete(application._id)}>Delete Application</button>
      </div>
    </div>
  );
};

export default ApplicationDetailsPopup;