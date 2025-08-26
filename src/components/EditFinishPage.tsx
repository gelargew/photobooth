import React, { useEffect, useState } from 'react';
import Card from './Card';
import { APP_CONFIG } from '../constants/config';
import { useNavigationStore } from '../stores/navigationStore';
import { usePhotoStore } from '../stores/photoStore';

export const EditFinishPage: React.FC = () => {
	const { navigateToLanding } = useNavigationStore();
	const { clearPhoto } = usePhotoStore();
	const [countdown, setCountdown] = useState(APP_CONFIG.COUNTDOWN_DURATION);

	const handleReturnHome = () => {
		clearPhoto();
		navigateToLanding();
	};

	useEffect(() => {
		// Start countdown immediately
		const interval = setInterval(() => {
			setCountdown((prev) => {
				if (prev <= 1) {
					clearInterval(interval);
					handleReturnHome();
					return 0;
				}
				return prev - 1;
			});
		}, 1000);

		return () => clearInterval(interval);
	}, [handleReturnHome]);

	return (
		<div className="page finish-page">
			<div className="content">
				<Card variant="light">
					<h1 className="title">
						Thank you!
						<br />
						Your photo will appear soon
						<br />
						on the videotron.
					</h1>

					<div className="countdown-container">
						<div className="countdown-number">
							{countdown}
						</div>
					</div>
				</Card>
			</div>
		</div>
	);
};