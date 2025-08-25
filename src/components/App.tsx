import React, { useState } from 'react';
import { LandingPage } from './LandingPage';
import { GetReadyPage } from './GetReadyPage';
import { WebcamPage } from './WebcamPage';
import { PreviewPage } from './PreviewPage';
import { FinishPage } from './FinishPage';
import { EditLandingPage } from './EditLandingPage';

type PageType = 'landing' | 'get-ready' | 'webcam' | 'preview' | 'finish' | 'edit-landing';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [capturedPhoto, setCapturedPhoto] = useState<string>('');

  const handleStartFromLanding = () => {
    setCurrentPage('get-ready');
  };

  const handleEditFromLanding = () => {
    setCurrentPage('edit-landing');
  };

  const handleStartCamera = () => {
    setCurrentPage('webcam');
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
    setCurrentPage('get-ready');
  };

  const handleStartFromEdit = () => {
    setCurrentPage('get-ready');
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
      case 'get-ready':
        return (
          <GetReadyPage 
            onStartCamera={handleStartCamera}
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