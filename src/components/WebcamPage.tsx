import React, { useEffect } from 'react';
import { useWebcam } from '../hooks/useWebcam';
import Button from './Button';
import { Camera } from 'lucide-react';
import { APP_CONFIG } from '../constants/config';
import { useWebcamStore } from '../stores/webcamStore';
import { usePhotoStore } from '../stores/photoStore';
import { useNavigationStore } from '../stores/navigationStore';

export const WebcamPage: React.FC = () => {
  const { videoRef, initializeWebcam, stopWebcam, capturePhoto, retryWebcam } = useWebcam();
  const { isWebcamActive, isLoading, error, countdown, isCapturing, setCountdown, setCapturing } = useWebcamStore();
  const { setCapturedPhoto } = usePhotoStore();
  const { navigateToPreview, navigateToLanding } = useNavigationStore();

  useEffect(() => {
    // Initialize webcam when component mounts
    initializeWebcam();

    return () => {
      stopWebcam();
    };
  }, [initializeWebcam, stopWebcam]);

  const handleRecord = () => {
    if (!isWebcamActive || isCapturing) return;

    setCapturing(true);
    setCountdown(APP_CONFIG.CAPTURE_COUNTDOWN);

    const countdownInterval = setInterval(() => {
      setCountdown(prevCountdown => {
        if (prevCountdown === null || prevCountdown <= 1) {
          clearInterval(countdownInterval);
          // Capture photo
          const photoData = capturePhoto();
          if (photoData) {
            setCapturedPhoto(photoData);
            navigateToPreview();
          }
          setCapturing(false);
          setCountdown(null);
          return null;
        }
        return prevCountdown - 1;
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
            <Button variant="gray" onClick={navigateToLanding}>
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