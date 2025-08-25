import React, { useEffect, useState } from 'react';
import Card from './Card';
import Button from './Button';
import { uploadPhotoDraft } from '../services/photoApi';
import { APP_CONFIG, ERROR_MESSAGES } from '../constants/config';

interface FinishPageProps {
  capturedPhoto: string;
  onReturnHome: () => void;
}

export const FinishPage: React.FC<FinishPageProps> = ({ capturedPhoto, onReturnHome }) => {
  const [countdown, setCountdown] = useState(APP_CONFIG.COUNTDOWN_DURATION);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    // Start photo upload when component mounts
    if (capturedPhoto) {
      handlePhotoUpload();
    }
  }, [capturedPhoto]);

  useEffect(() => {
    // Start countdown immediately
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          onReturnHome();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onReturnHome]);

  const handlePhotoUpload = async () => {
    setIsUploading(true);
    setUploadError(null);
    
    try {
      const result = await uploadPhotoDraft(capturedPhoto);
      
      if (result.success) {
        setUploadSuccess(true);
        console.log('Photo uploaded successfully:', result.data);
      } else {
        setUploadError(result.error || 'Upload failed');
      }
    } catch (error) {
      setUploadError('Network error occurred');
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const retryUpload = () => {
    handlePhotoUpload();
  };

  return (
    <div className="page finish-page">
      <div className="content">
        <Card variant="light">
          <h1 className="title">Thank You!</h1>
          <p className="subtitle">Your photo has been captured successfully</p>
          <div className="countdown-container">
            <p>Returning to home in {countdown} seconds...</p>
            <div className="button-container">
              <Button variant="blue" onClick={onReturnHome}>
                Return Home Now
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};