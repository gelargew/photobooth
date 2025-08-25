import React from 'react';
import Card from './Card';
import Button from './Button';

interface LandingPageProps {
  onStartClick: () => void;
  onEditClick: () => void; // kept for compatibility (unused in UI)
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartClick }) => {
  return (
    <div className="page landing-page">
      <div className="content">
        <Card variant="dark">
          <h1 className="title">Welcome to the Photobooth!</h1>
          <p className="subtitle">Get ready to strike your best pose.<br/>Tap Start when you're ready!</p>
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