import React from 'react';
import Button from './Button';

interface PreviewPageProps {
  capturedPhoto: string;
  onFinish: () => void;
  onRetake: () => void;
}

export const PreviewPage: React.FC<PreviewPageProps> = ({ capturedPhoto, onFinish, onRetake }) => {
  return (
    <div className="page preview-page">
      <img src={capturedPhoto} alt="Captured photo" className="preview-image" />
      
      <div className="preview-controls">
        <Button variant="gray" onClick={onRetake}>
          Retake
        </Button>
        <Button variant="blue" onClick={onFinish}>
          Finish
        </Button>
      </div>
    </div>
  );
};