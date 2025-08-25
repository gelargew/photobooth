import React from 'react';
import Card from './Card';
import Button from './Button';
import { useNavigationStore } from '../stores/navigationStore';

export const EditLandingPage: React.FC = () => {
  const { navigateToWebcam } = useNavigationStore();
  return (
    <div className="page edit-landing-page">
      <div className="content">
        <Card variant="light">
          <h1 className="title">Edit Mode</h1>
          <p className="subtitle">Configure your photobooth settings</p>
          <div className="button-container">
            <Button variant="blue" onClick={navigateToWebcam}>
              Start
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};