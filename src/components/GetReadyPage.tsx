import React from 'react';

interface GetReadyPageProps {
  onStartCamera: () => void;
}

export const GetReadyPage: React.FC<GetReadyPageProps> = ({ onStartCamera }) => {
  return (
    <div className="page get-ready-page">
      <div className="content">
        <h1 className="title">Get Ready!</h1>
        <p className="subtitle">Position yourself in front of the camera</p>
        <button className="start-button" onClick={onStartCamera}>
          Start Camera
        </button>
      </div>
    </div>
  );
};