import React, { useEffect, useState } from 'react';
import { useWebcam } from '../hooks/useWebcam';
import Button from './Button';
import { Camera } from 'lucide-react';
import { APP_CONFIG } from '../constants/config';

interface WebcamPageProps {
  onPhotoCapture: (photoData: string) => void;
  onGoBack: () => void;
}

export const WebcamPage: React.FC<WebcamPageProps> = ({ onPhotoCapture, onGoBack }) => {
  const { videoRef, isWebcamActive, isLoading, error, initializeWebcam, stopWebcam, capturePhoto, retryWebcam } = useWebcam();
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    // Initialize webcam when component mounts
    initializeWebcam();

    return () => {
      stopWebcam();
    };
  }, [initializeWebcam, stopWebcam]);

  const handleRecord = () => {
    if (!isWebcamActive || isCapturing) return;

    setIsCapturing(true);
    setCountdown(APP_CONFIG.CAPTURE_COUNTDOWN);

    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev === null || prev <= 1) {
          clearInterval(countdownInterval);
          // Capture photo
          const photoData = capturePhoto();
          if (photoData) {
            onPhotoCapture(photoData);
          }
          setIsCapturing(false);
          setCountdown(null);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="page webcam-page">
      <video ref={videoRef} className="webcam-video" autoPlay muted />

      {isLoading && (
        <div className="webcam-loading">
          <p>Starting camera...</p>
        </div>
      )}

      {error && (
        <div className="webcam-error">
          <p>Error: {error}</p>
          <div className="error-actions">
            <Button variant="blue" onClick={retryWebcam}>
              Try Again
            </Button>
            <Button variant="gray" onClick={onGoBack}>
              Go Back
            </Button>
          </div>
        </div>
      )}

      {countdown !== null && (
        <div className="countdown-overlay">
          <div className="countdown-number">{countdown}</div>
        </div>
      )}

      {!isLoading && !error && (
        <div className="webcam-controls">
          <button
            className={`record-button ${isCapturing ? 'capturing' : ''}`}
            onClick={handleRecord}
            disabled={!isWebcamActive || isCapturing}
          >
            <Camera className="record-icon" />
          </button>
        </div>
      )}
    </div>
  );
};