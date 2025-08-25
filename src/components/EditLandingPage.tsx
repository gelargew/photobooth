import React from 'react';
import Card from './Card';
import Button from './Button';
import { useNavigationStore } from '../stores/navigationStore';

export const EditLandingPage: React.FC = () => {
  const { navigateToEdit } = useNavigationStore();
  return (
    <div className="page edit-landing-page">
      <div className="content">
        <Card variant="light">
          <h1 className="title">Hi there!</h1>
          <p className="subtitle">Your photo is ready — now let’s make it special. Add your personal touch with a message, overlay, and style!</p>
          <div className="button-container">
            <Button variant="blue" onClick={navigateToEdit}>
              Start
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};