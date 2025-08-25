import React, { useEffect, useState } from 'react';

interface FinishPageProps {
  onReturnHome: () => void;
}

export const FinishPage: React.FC<FinishPageProps> = ({ onReturnHome }) => {
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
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

  return (
    <div className="page finish-page">
      <div className="content">
        <h1 className="title">Thank You!</h1>
        <p className="subtitle">Your photo has been captured successfully</p>
        <div className="countdown-container">
          <p>Returning to home in {countdown} seconds...</p>
          <button className="home-button" onClick={onReturnHome}>
            Return Home Now
          </button>
        </div>
      </div>
    </div>
  );
};