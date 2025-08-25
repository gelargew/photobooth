import React, { useEffect, useState } from 'react';
import Card from './Card';
import Button from './Button';
import { uploadPhotoDraft } from '../services/photoApi';
import { APP_CONFIG, ERROR_MESSAGES } from '../constants/config';
import { usePhotoStore } from '../stores/photoStore';
import { useNavigationStore } from '../stores/navigationStore';

export const FinishPage: React.FC = () => {
	const { navigateToLanding } = useNavigationStore();
	const {
		capturedPhoto,
		isUploading,
		uploadSuccess,
		uploadError,
		setUploadStatus,
		clearPhoto,
	} = usePhotoStore();
	const handleReturnHome = () => {
		clearPhoto();
		navigateToLanding();
	};
	const [countdown, setCountdown] = useState(APP_CONFIG.COUNTDOWN_DURATION);

	useEffect(() => {
		// Start photo upload when component mounts
		if (capturedPhoto) {
			handlePhotoUpload();
		}
	}, [capturedPhoto]);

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

	const handlePhotoUpload = async () => {
		setUploadStatus({ isUploading: true, uploadError: null });

		try {
			const result = await uploadPhotoDraft(capturedPhoto);

			if (result.success) {
				setUploadStatus({ uploadSuccess: true, isUploading: false });
				console.log('Photo uploaded successfully:', result.data);
			} else {
				setUploadStatus({
					uploadError: result.error || 'Upload failed',
					isUploading: false,
				});
			}
		} catch (error) {
			setUploadStatus({
				uploadError: 'Network error occurred',
				isUploading: false,
			});
			console.error('Upload error:', error);
		}
	};

	const retryUpload = () => {
		handlePhotoUpload();
	};

	return (
		<div className="page finish-page">
			<div className="content">
				<Card variant="light">
					<h1 className="title">
						Thank You!
						<br />
						Your moment is saved.
					</h1>

					<div className="countdown-container">
						<p>Continue the fun by editing and customizing your photo at the tablet station outside the booth!</p>
						<div className="countdown-number">
							{countdown}
						</div>
					</div>
				</Card>
			</div>
		</div>
	);
};
