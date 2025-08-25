import React from 'react';
import { LandingPage } from './LandingPage';
import { WebcamPage } from './WebcamPage';
import { PreviewPage } from './PreviewPage';
import { FinishPage } from './FinishPage';
import { EditLandingPage } from './EditLandingPage';
import { useNavigationStore } from '../stores/navigationStore';
import { usePhotoStore } from '../stores/photoStore';

export const App: React.FC = () => {
  const { currentPage, navigateToWebcam, navigateToPreview, navigateToFinish, navigateToLanding, navigateToEditLanding } = useNavigationStore();
  const { capturedPhoto, setCapturedPhoto, clearPhoto } = usePhotoStore();

  const handleStartFromLanding = () => {
    navigateToWebcam();
  };

  const handleEditFromLanding = () => {
    navigateToEditLanding();
  };



  const handlePhotoCapture = (photoData: string) => {
    setCapturedPhoto(photoData);
    navigateToPreview();
  };

  const handleFinish = () => {
    navigateToFinish();
  };

  const handleRetake = () => {
    navigateToWebcam();
  };

  const handleReturnHome = () => {
    clearPhoto();
    navigateToLanding();
  };

  const handleGoBack = () => {
    navigateToLanding();
  };

  const handleStartFromEdit = () => {
    navigateToWebcam();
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