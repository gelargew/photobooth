import React from 'react';

interface EditLandingPageProps {
  onStartClick: () => void;
}

export const EditLandingPage: React.FC<EditLandingPageProps> = ({ onStartClick }) => {
  return (
    <div className="page edit-landing-page">
      <div className="content">
        <h1 className="title">Edit Mode</h1>
        <p className="subtitle">Configure your photobooth settings</p>
        <button className="start-button" onClick={onStartClick}>
          Start
        </button>
      </div>
    </div>
  );
};