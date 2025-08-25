import React from 'react';
import Button from './Button';
import { usePhotoStore } from '../stores/photoStore';
import { useNavigationStore } from '../stores/navigationStore';

export const PreviewPage: React.FC = () => {
  const { capturedPhoto } = usePhotoStore();
  const { navigateToFinish, navigateToWebcam } = useNavigationStore();
  return (
    <div className="page preview-page">
      <img src={capturedPhoto} alt="Captured photo" className="preview-image" />
      
      <div className="preview-controls">
        <Button variant="gray" onClick={navigateToWebcam}>
          Retake
        </Button>
        <Button variant="blue" onClick={navigateToFinish}>
          Finish
        </Button>
      </div>
    </div>
  );
};