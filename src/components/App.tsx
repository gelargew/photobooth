import React from 'react';
import { LandingPage } from './LandingPage';
import { WebcamPage } from './WebcamPage';
import { PreviewPage } from './PreviewPage';
import { FinishPage } from './FinishPage';
import { EditLandingPage } from './EditLandingPage';
import { EditPage } from './EditPage';
import { EditFinishPage } from './EditFinishPage';
import { useNavigationStore } from '../stores/navigationStore';

export const App: React.FC = () => {
  const { currentPage } = useNavigationStore();

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage />;
      case 'webcam':
        return <WebcamPage />;
      case 'preview':
        return <PreviewPage />;
      case 'finish':
        return <FinishPage />;
      case 'edit-landing':
        return <EditLandingPage />;
      case 'edit':
        return <EditPage />;
      case 'edit-finish':
        return <EditFinishPage />;
      default:
        return null;
    }
  };

  return (
    <div className="app">
      {renderCurrentPage()}
    </div>
  );
};