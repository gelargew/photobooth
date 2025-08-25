import React from 'react';
import Card from './Card';
import Button from './Button';
import { useNavigationStore } from '../stores/navigationStore';

export const LandingPage: React.FC = () => {
  const { navigateToWebcam, navigateToEditLanding } = useNavigationStore()
	return (
		<div className="page landing-page">
			<div className="content">
				<Card variant="dark">
					<h1 className="title">Welcome to the Photobooth!</h1>
					<p className="subtitle">
						Get ready to strike your best pose.
						<br />
						Tap Start when you're ready!
					</p>
					<div className="button-container">
						<Button variant="blue" onClick={navigateToWebcam}>
							Start
						</Button>
						<Button variant="gray" onClick={navigateToEditLanding}>
							Edit
						</Button>
					</div>
				</Card>
			</div>
		</div>
	);
};
