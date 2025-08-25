import React from 'react';
import Card from './Card';
import Button from './Button';

interface EditLandingPageProps {
  onStartClick: () => void;
}

export const EditLandingPage: React.FC<EditLandingPageProps> = ({ onStartClick }) => {
  return (
    <div className="page edit-landing-page">
      <div className="content">
        <Card variant="light">
          <h1 className="title">Edit Mode</h1>
          <p className="subtitle">Configure your photobooth settings</p>
          <div className="button-container">
            <Button variant="blue" onClick={onStartClick}>
              Start
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};