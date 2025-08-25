import React, { useState } from 'react';
import Button from './Button';
import { useNavigationStore } from '../stores/navigationStore';

type EditStep = 'frame' | 'icons';

export const EditPage: React.FC = () => {
  const { navigateToPreview } = useNavigationStore();
  const [currentStep, setCurrentStep] = useState<EditStep>('frame');
  const [message, setMessage] = useState('');
  const [selectedFrame, setSelectedFrame] = useState<typeof frames[0] | null>(null);

  const frames = [
    {
      filename: 'frame1.png',
      text: { x: 50, y: 20, size: 1.5, color: '#ffffff' }
    },
    {
      filename: 'frame2.png',
      text: { x: 50, y: 85, size: 1.2, color: '#000000' }
    },
    {
      filename: 'frame3.png',
      text: { x: 50, y: 15, size: 1.8, color: '#ffffff' }
    },
    {
      filename: 'frame4.png',
      text: { x: 50, y: 75, size: 1.4, color: '#333333' }
    },
    {
      filename: 'frame5.png',
      text: { x: 50, y: 90, size: 1.3, color: '#ffffff' }
    }
  ];

  const handleNextStep = () => {
    if (currentStep === 'frame') {
      setCurrentStep('icons');
    } else {
      navigateToPreview();
    }
  };

  const handleFrameSelect = (frame: typeof frames[0]) => {
    setSelectedFrame(frame);
  };

  return (
    <div className="page edit-page">
      <div className="edit-container">
        {/* Left Column - Image Preview */}
        <div className="edit-left-column">
          <h2 className="photo-title">Your Photo!</h2>
          <div className="photo-container">
            <img
              src="https://picsum.photos/400/400"
              alt="Your photo"
              className="photo-preview"
            />
            {selectedFrame && (
              <>
                <img
                  src={`./assets/frames/${selectedFrame.filename}`}
                  alt="Selected frame"
                  className="frame-overlay"
                />
                {message && (
                  <div
                    className="text-overlay"
                    style={{
                      left: `${selectedFrame.text.x}%`,
                      top: `${selectedFrame.text.y}%`,
                      fontSize: `${selectedFrame.text.size}vw`,
                      color: selectedFrame.text.color,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    {message}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right Column - Tools */}
        <div className="edit-right-column">
          {currentStep === 'frame' && (
            <div className="frame-tools">
              <div className="message-section">
                <label htmlFor="message" className="message-label">
                  Write a short message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, 80))}
                  maxLength={80}
                  className="message-textarea"
                  placeholder="Add your message here..."
                />
                <div className="char-count">{message.length}/80</div>
              </div>

              <div className="frame-section">
                <h3 className="section-title">Choose your template</h3>
                <div className="frame-gallery-container">
                  <div className="frame-gallery">
                    {frames.map((frame) => (
                      <div
                        key={frame.filename}
                        className={`frame-option ${
                          selectedFrame?.filename === frame.filename ? 'selected' : ''
                        }`}
                        onClick={() => handleFrameSelect(frame)}
                      >
                        <img
                          src={`./assets/frames/${frame.filename}`}
                          alt={`Frame ${frame.filename}`}
                          className="frame-thumbnail"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="action-section">
                <Button
                  variant="blue"
                  onClick={handleNextStep}
                  disabled={!selectedFrame}
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {currentStep === 'icons' && (
            <div className="icon-tools">
              <h3 className="section-title">Add Icons</h3>
              <p className="section-description">Icon selection coming soon...</p>
              <div className="action-section">
                <Button variant="blue" onClick={handleNextStep}>
                  Finish
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};