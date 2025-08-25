import React, { useState } from 'react';
import { LandingPage } from './LandingPage';

import { WebcamPage } from './WebcamPage';
import { PreviewPage } from './PreviewPage';
import { FinishPage } from './FinishPage';
import { EditLandingPage } from './EditLandingPage';

type PageType = 'landing' | 'webcam' | 'preview' | 'finish' | 'edit-landing';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [capturedPhoto, setCapturedPhoto] = useState<string>('');

  const handleStartFromLanding = () => {
    setCurrentPage('webcam');
  };

  const handleEditFromLanding = () => {
    setCurrentPage('edit-landing');
  };



  const handlePhotoCapture = (photoData: string) => {
    setCapturedPhoto(photoData);
    setCurrentPage('preview');
  };

  const handleFinish = () => {
    setCurrentPage('finish');
  };

  const handleRetake = () => {
    setCurrentPage('webcam');
  };

  const handleReturnHome = () => {
    setCapturedPhoto('');
    setCurrentPage('landing');
  };

  const handleGoBack = () => {
    setCurrentPage('landing');
  };

  const handleStartFromEdit = () => {
    setCurrentPage('webcam');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage 
            onStartClick={handleStartFromLanding}
            onEditClick={handleEditFromLanding}
          />
        );

      case 'webcam':
        return (
          <WebcamPage 
            onPhotoCapture={handlePhotoCapture}
            onGoBack={handleGoBack}
          />
        );
      case 'preview':
        return (
          <PreviewPage 
            capturedPhoto={capturedPhoto}
            onFinish={handleFinish}
            onRetake={handleRetake}
          />
        );
      case 'finish':
        return (
          <FinishPage 
            capturedPhoto={capturedPhoto}
            onReturnHome={handleReturnHome}
          />
        );
      case 'edit-landing':
        return (
          <EditLandingPage 
            onStartClick={handleStartFromEdit}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app">
      {renderCurrentPage()}
    </div>
  );
};