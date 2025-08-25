import { useState, useRef, useCallback } from 'react';
import { APP_CONFIG } from '../constants/config';

export const useWebcam = () => {
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const initializeWebcam = useCallback(async () => {
    console.log('Initializing webcam...');
    setIsLoading(true);
    setError(null);

    try {
      // Wait for video element to be available
      let attempts = 0;
      while (!videoRef.current && attempts < 10) {
        await new Promise(resolve => setTimeout(resolve, 100));
        attempts++;
      }

      if (!videoRef.current) {
        throw new Error('Video element not found after waiting');
      }

      console.log('Requesting webcam access...');
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1920, height: 1080 } 
      });
      
      console.log('Webcam access granted, setting up stream...');
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      
      await videoRef.current.play();
      console.log('Webcam stream started successfully');
      
      setIsWebcamActive(true);
    } catch (err) {
      console.error('Error accessing webcam:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to access webcam';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const stopWebcam = useCallback(() => {
    console.log('Stopping webcam...');
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsWebcamActive(false);
    setError(null);
  }, []);

  const capturePhoto = useCallback((): string | null => {
    if (!videoRef.current || !isWebcamActive) {
      console.error('Cannot capture photo: webcam not active');
      return null;
    }

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) {
      console.error('Cannot get canvas context');
      return null;
    }

    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);
    
    return canvas.toDataURL(APP_CONFIG.PHOTO_FORMAT, APP_CONFIG.PHOTO_QUALITY);
  }, [isWebcamActive]);

  const retryWebcam = useCallback(() => {
    setError(null);
    initializeWebcam();
  }, [initializeWebcam]);

  return {
    videoRef,
    isWebcamActive,
    isLoading,
    error,
    initializeWebcam,
    stopWebcam,
    capturePhoto,
    retryWebcam
  };
};