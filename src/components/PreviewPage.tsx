import React from 'react';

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
        <button className="retake-button" onClick={onRetake}>
          Retake
        </button>
        <button className="finish-button" onClick={onFinish}>
          Finish
        </button>
      </div>
    </div>
  );
};