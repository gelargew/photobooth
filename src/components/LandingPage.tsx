import React from 'react';

interface LandingPageProps {
  onStartClick: () => void;
  onEditClick: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartClick, onEditClick }) => {
  return (
    <div className="page landing-page">
      <div className="content">
        <h1 className="title">Welcome to Photobooth</h1>
        <div className="button-container">
          <button className="start-button" onClick={onStartClick}>
            Start
          </button>
          <button className="edit-button" onClick={onEditClick}>
            Edit
          </button>
        </div>
      </div>
    </div>
  );
};