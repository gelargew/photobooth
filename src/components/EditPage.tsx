import React, { useState, useEffect } from 'react';
import Button from './Button';
import { useNavigationStore } from '../stores/navigationStore';
import { usePhotoStore } from '../stores/photoStore';
import { uploadPhoto, getDraftPhoto } from '../services/photoApi';
import { composeImage } from '../utils/imageComposer';

// Import frame assets
import frame1 from '../../assets/frames/frame1.png';
import frame2 from '../../assets/frames/frame2.png';
import frame3 from '../../assets/frames/frame3.png';
import frame4 from '../../assets/frames/frame4.png';
import frame5 from '../../assets/frames/frame5.png';

// Import demo frame assets for thumbnails
import demoFrame1 from '../../assets/frames/demo/frame1.png';
import demoFrame2 from '../../assets/frames/demo/frame2.png';
import demoFrame3 from '../../assets/frames/demo/frame3.png';
import demoFrame4 from '../../assets/frames/demo/frame4.png';
import demoFrame5 from '../../assets/frames/demo/frame5.png';

// Import icon assets
import heartIcon from '../../assets/icons/heart.png';
import starIcon from '../../assets/icons/star.png';
import sparkleIcon from '../../assets/icons/sparkle.png';
import moonIcon from '../../assets/icons/moon.png';
import sunIcon from '../../assets/icons/sun.png';
import plabsIcon from '../../assets/icons/plabs.png';

type EditStep = 'frame' | 'icons';

type IconType = {
	filename: string;
	src: string;
	group: string;
	x: number;
	y: number;
};

type FrameType = {
	filename: string;
	src: string;
	demoSrc: string;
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
			src: frame1,
			demoSrc: demoFrame1,
			text: { x: 3, y: 92, size: 1.2, color: '#000000' },
		},
		{
			filename: 'frame2.png',
			src: frame2,
			demoSrc: demoFrame2,
			text: { x: 3, y: 67, size: 1.2, color: '#ffffff' },
		},
		{
			filename: 'frame3.png',
			src: frame3,
			demoSrc: demoFrame3,
			text: { x: 3, y: 79   , size: 1.2, color: '#ffffff' },
		},
		{
			filename: 'frame4.png',
			src: frame4,
			demoSrc: demoFrame4,
			text: { x: 7, y: 80   , size: 1.2, color: '#000000' },
		},
		{
			filename: 'frame5.png',
			src: frame5,
			demoSrc: demoFrame5,
			text: { x: 12, y: 84  , size: 1.2, color: '#ffffff' },
		},
	];

	const icons = [
    {
			filename: 'plabs.png',
			src: plabsIcon,
			group: 'event',
			x: 90,
			y: 28,
		},
		{
			filename: 'heart.png',
			src: heartIcon,
			group: 'sticker',
			x: 20,
			y: 20,
		},
		{
			filename: 'star.png',
			src: starIcon,
			group: 'sticker',
			x: 80,
			y: 20,
		},
		{
			filename: 'sparkle.png',
			src: sparkleIcon,
			group: 'sticker',
			x: 20,
			y: 40,
		},
		{
			filename: 'moon.png',
			src: moonIcon,
			group: 'mood',
			x: 40,
			y: 30,
		},
		{
			filename: 'sun.png',
			src: sunIcon,
			group: 'mood',
			x: 60,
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
							src: selectedFrame.src,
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
					src: icon.src,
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
								src={selectedFrame.src}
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
											transform: 'translateY(-50%)',
										}}
									>
										{message}
									</div>
								)}
								{selectedIcons.map((icon, index) => (
									<img
										key={`${icon.filename}-${index}`}
										src={icon.src}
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
																				src={frame.demoSrc}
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
																src={icon.src}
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
