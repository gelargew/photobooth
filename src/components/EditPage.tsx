import React, { useState, useEffect } from 'react';
import Button from './Button';
import { useNavigationStore } from '../stores/navigationStore';
import { usePhotoStore } from '../stores/photoStore';
import { uploadPhoto, getDraftPhoto } from '../services/photoApi';
import { composeImage } from '../utils/imageComposer';

type EditStep = 'frame' | 'icons';

type IconType = {
	filename: string;
	group: string;
	x: number;
	y: number;
};

type FrameType = {
	filename: string;
	text: { x: number; y: number; size: number; color: string };
};

export const EditPage: React.FC = () => {
	const { navigateToPreview, navigateToWebcam, navigateToEditFinish } = useNavigationStore();
	const { capturedPhoto, isUploading, setUploadStatus } = usePhotoStore();
	const [currentStep, setCurrentStep] = useState<EditStep>('frame');
	const [message, setMessage] = useState('');
	const [selectedFrame, setSelectedFrame] = useState<FrameType | null>(null);
	const [selectedIcons, setSelectedIcons] = useState<IconType[]>([]);
	const [photoToEdit, setPhotoToEdit] = useState<string | null>(null);
	const [isLoadingPhoto, setIsLoadingPhoto] = useState(true);
	const [photoError, setPhotoError] = useState<string | null>(null);

	// Fetch draft photo when component mounts
	useEffect(() => {
		const fetchDraftPhoto = async () => {
			try {
				setIsLoadingPhoto(true);
				setPhotoError(null);
				const result = await getDraftPhoto();
				
				if (result.success && result.data?.url) {
					setPhotoToEdit(result.data.url);
				} else {
					setPhotoError(result.error || 'Failed to load photo');
				}
			} catch (error) {
				setPhotoError('Network error occurred');
			} finally {
				setIsLoadingPhoto(false);
			}
		};

		fetchDraftPhoto();
	}, []);

	const frames = [
		{
			filename: 'frame1.png',
			text: { x: 50, y: 20, size: 1.5, color: '#ffffff' },
		},
		{
			filename: 'frame2.png',
			text: { x: 50, y: 85, size: 1.2, color: '#000000' },
		},
		{
			filename: 'frame3.png',
			text: { x: 50, y: 15, size: 1.8, color: '#ffffff' },
		},
		{
			filename: 'frame4.png',
			text: { x: 50, y: 75, size: 1.4, color: '#333333' },
		},
		{
			filename: 'frame5.png',
			text: { x: 50, y: 90, size: 1.3, color: '#ffffff' },
		},
	];

	const icons = [
		{
			filename: 'heart.png',
			group: 'sticker',
			x: 20,
			y: 20,
		},
		{
			filename: 'star.png',
			group: 'sticker',
			x: 80,
			y: 20,
		},
		{
			filename: 'sparkle.png',
			group: 'mood',
			x: 20,
			y: 80,
		},
		{
			filename: 'moon.png',
			group: 'mood',
			x: 80,
			y: 80,
		},
		{
			filename: 'sun.png',
			group: 'mood',
			x: 50,
			y: 50,
		},
		{
			filename: 'plabs.png',
			group: 'event',
			x: 50,
			y: 30,
		},
	];

	const handleNextStep = async () => {
		if (currentStep === 'frame') {
			setCurrentStep('icons');
		} else {
			// Upload photo when finishing
			try {
				// Validate photo URL before composition
				if (!photoToEdit) {
					throw new Error('No photo available for editing');
				}
				if (!photoToEdit.startsWith('http')) {
					throw new Error('Invalid photo URL: Photo must be a valid URL');
				}

				setUploadStatus({ isUploading: true, uploadError: null });

				// Compose the final image with overlays
				const frameOverlay = selectedFrame
					? {
							filename: selectedFrame.filename,
							text: message
								? {
										content: message,
										x: selectedFrame.text.x,
										y: selectedFrame.text.y,
										size: selectedFrame.text.size,
										color: selectedFrame.text.color,
									}
								: undefined,
						}
					: undefined;

				const iconOverlays = selectedIcons.map((icon) => ({
					filename: icon.filename,
					x: icon.x,
					y: icon.y,
				}));

				// Generate composite image
				const compositeImageDataUrl = await composeImage(
					photoToEdit,
					frameOverlay,
					iconOverlays,
					message
				);

				// Validate composite image data before upload
				if (!compositeImageDataUrl || !compositeImageDataUrl.startsWith('data:')) {
					throw new Error('Invalid composite image: Failed to generate image data');
				}

				// Upload the composite image
				const result = await uploadPhoto(compositeImageDataUrl);

				if (result.success) {
					setUploadStatus({ isUploading: false, uploadSuccess: true });
					navigateToEditFinish();
				} else {
					setUploadStatus({
						isUploading: false,
						uploadError: result.error || 'Upload failed',
					});
				}
			} catch (error) {
				setUploadStatus({
					isUploading: false,
					uploadError: 'Network error occurred',
				});
			}
		}
	};

	const handleFrameSelect = (frame: FrameType) => {
		setSelectedFrame(frame);
	};

	const handleIconSelect = (icon: IconType) => {
		setSelectedIcons((prev) => {
			const isSelected = prev.some((i) => i.filename === icon.filename);
			if (isSelected) {
				return prev.filter((i) => i.filename !== icon.filename);
			} else {
				return [...prev, icon];
			}
		});
	};

	const groupedIcons = icons.reduce(
		(acc, icon) => {
			if (!acc[icon.group]) {
				acc[icon.group] = [];
			}
			acc[icon.group].push(icon);
			return acc;
		},
		{} as Record<string, IconType[]>
	);

	return (
		<div className="page edit-page">
			<div className="edit-container">
				{/* Left Column - Image Preview */}
				<div className="edit-left-column">
					<h2 className="photo-title">Your Photo!</h2>
					<div className="photo-container">
						{isLoadingPhoto ? (
							<div className="loading-state">Loading photo...</div>
						) : photoError ? (
							<div className="error-state">Error: {photoError}</div>
						) : photoToEdit ? (
							<img src={photoToEdit} alt="Your photo" className="photo-preview" />
						) : (
							<div className="no-photo-state">No photo available</div>
						)}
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
											transform: 'translate(-50%, -50%)',
										}}
									>
										{message}
									</div>
								)}
								{selectedIcons.map((icon, index) => (
									<img
										key={`${icon.filename}-${index}`}
										src={`./assets/icons/${icon.filename}`}
										alt={`Icon ${icon.filename}`}
										className="icon-overlay"
										style={{
											left: `${icon.x}%`,
											top: `${icon.y}%`,
											transform: 'translate(-50%, -50%)',
										}}
									/>
								))}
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
									disabled={!selectedFrame || isLoadingPhoto || !!photoError || !photoToEdit}
								>
									Next
								</Button>
							</div>
						</div>
					)}

					{currentStep === 'icons' && (
						<div className="icon-tools">
							<h3 className="section-title">Insert Overlay</h3>
							<p className="section-description">
								Choose stickers and decorations for your photo
							</p>

							<div className="icon-groups-container">
								{selectedIcons.length === 0 && (
									<div className="no-overlay">
										<div className="no-overlay-icon">🚫</div>
										<div className="no-overlay-text">
											<div className="no-overlay-title">No Overlay</div>
											<div className="no-overlay-subtitle">
												Clean photo without decorations
											</div>
										</div>
									</div>
								)}
								{Object.entries(groupedIcons).map(([group, groupIcons]) => (
									<div key={group} className="icon-group">
										<h4 className="group-title">
											{group.charAt(0).toUpperCase() + group.slice(1)}
										</h4>
										<div className="icon-gallery">
											{groupIcons.map((icon) => (
												<div
													key={icon.filename}
													className={`icon-option ${
														selectedIcons.some((i) => i.filename === icon.filename)
															? 'selected'
															: ''
													}`}
													onClick={() => handleIconSelect(icon)}
												>
													<img
														src={`./assets/icons/${icon.filename}`}
														alt={`${group} ${icon.filename}`}
														className="icon-thumbnail"
													/>
													<span className="icon-name">
														{icon.filename.replace('.png', '')}
													</span>
												</div>
											))}
										</div>
									</div>
								))}
							</div>

							<div className="action-section">
								<Button variant="gray" onClick={() => setCurrentStep('frame')}>
									Back
								</Button>
								<Button variant="blue" onClick={handleNextStep} disabled={isUploading || isLoadingPhoto || !!photoError || !photoToEdit}>
									{isUploading ? 'Uploading...' : 'Finish'}
								</Button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};
