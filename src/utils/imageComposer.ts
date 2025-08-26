/**
 * Image composition utility for combining photo, frame, and icons into a single image
 */

export interface IconOverlay {
  filename: string;
  src: string;
  x: number;
  y: number;
}

export interface FrameOverlay {
  filename: string;
  src: string;
  text?: {
    content: string;
    x: number;
    y: number;
    size: number;
    color: string;
  };
}

/**
 * Loads an image from a URL and returns a Promise that resolves to an HTMLImageElement
 */
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous'; // Enable CORS for external images
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Composes a final image by combining the base photo with frame and icon overlays
 * @param photoUrl - URL of the base photo
 * @param frame - Frame overlay configuration
 * @param icons - Array of icon overlays
 * @param message - Optional text message to overlay
 * @returns Promise that resolves to a data URL of the composed image
 */
export async function composeImage(
  photoUrl: string,
  frame?: FrameOverlay,
  icons: IconOverlay[] = [],
  message?: string
): Promise<string> {
  // Create canvas with standard dimensions
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) {
    throw new Error('Failed to get canvas context');
  }

  // Set canvas dimensions to be square
  const canvasSize = 800;
  canvas.width = canvasSize;
  canvas.height = canvasSize;

  try {
    // Load and draw the base photo with object-fit: cover behavior
    const baseImage = await loadImage(photoUrl);
    
    // Calculate dimensions to maintain aspect ratio (object-fit: cover)
    const imageAspect = baseImage.width / baseImage.height;
    const canvasAspect = 1; // Square canvas
    
    let drawWidth, drawHeight, drawX, drawY;
    
    if (imageAspect > canvasAspect) {
      // Image is wider than canvas - fit to height and crop sides
      drawHeight = canvasSize;
      drawWidth = drawHeight * imageAspect;
      drawX = (canvasSize - drawWidth) / 2;
      drawY = 0;
    } else {
      // Image is taller than canvas - fit to width and crop top/bottom
      drawWidth = canvasSize;
      drawHeight = drawWidth / imageAspect;
      drawX = 0;
      drawY = (canvasSize - drawHeight) / 2;
    }
    
    ctx.drawImage(baseImage, drawX, drawY, drawWidth, drawHeight);

    // Draw frame if provided
    if (frame) {
      const frameImage = await loadImage(frame.src);
      ctx.drawImage(frameImage, 0, 0, canvasSize, canvasSize);

      // Draw text message if provided and frame has text configuration
      if (message && frame.text) {
        ctx.font = `${frame.text.size * 16}px Arial`; // Convert vw to px approximation
        ctx.fillStyle = frame.text.color;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        const textX = (frame.text.x / 100) * canvasSize;
        const textY = (frame.text.y / 100) * canvasSize;
        
        // Handle multi-line text
        const lines = message.split('\n');
        const lineHeight = frame.text.size * 16 * 1.2; // Add line spacing
        
        lines.forEach((line, index) => {
          const yOffset = (index - (lines.length - 1) / 2) * lineHeight;
          ctx.fillText(line, textX, textY + yOffset);
        });
      }
    }

    // Draw icons
    for (const icon of icons) {
      const iconImage = await loadImage(icon.src);
      const iconSize = 60; // Standard icon size in pixels
      const iconX = (icon.x / 100) * canvasSize - iconSize / 2;
      const iconY = (icon.y / 100) * canvasSize - iconSize / 2;
      
      ctx.drawImage(iconImage, iconX, iconY, iconSize, iconSize);
    }

    // Convert canvas to data URL
    return canvas.toDataURL('image/jpeg', 0.9);
  } catch (error) {
    throw new Error(`Failed to compose image: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}