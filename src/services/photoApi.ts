import { API_CONFIG, ERROR_MESSAGES } from '../constants/config';

export interface PhotoUploadResponse {
  success: boolean;
  data?: {
    id: number;
    filename: string;
    originalName: string;
    gcsUrl: string;
    frame?: string;
    iconData?: Array<{
      id: number;
      x: number;
      y: number;
      photoId: number;
      iconId: number;
    }>;
    createdAt: string;
  };
  error?: string;
  details?: string;
}

export interface PhotoDraftResponse {
  success: boolean;
  data?: {
    id: number;
    url: string;
    createdAt: string;
  };
  error?: string;
}

// Convert base64 data URL to File object
function dataURLtoFile(dataURL: string, filename: string): File {
  if (!dataURL || typeof dataURL !== 'string') {
    throw new Error('Invalid data URL: must be a non-empty string');
  }

  if (!dataURL.startsWith('data:')) {
    throw new Error('Invalid data URL: must start with "data:"');
  }

  const arr = dataURL.split(',');
  if (arr.length !== 2) {
    throw new Error('Invalid data URL format: missing comma separator');
  }

  const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';

  try {
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }

    return new File([u8arr], filename, { type: mime });
  } catch (error) {
    throw new Error(`Failed to decode base64 data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function uploadPhoto(
  photoDataUrl: string
): Promise<PhotoUploadResponse> {
  try {
    const formData = new FormData();

    // Convert base64 to file
    const file = dataURLtoFile(photoDataUrl, `photobooth-composite-${Date.now()}.jpg`);
    formData.append('file', file);

    const response = await fetch(API_CONFIG.ENDPOINTS.PHOTO_CREATE, {
      method: 'POST',
      headers: {
        'Authorization': API_CONFIG.API_KEY
      },
      body: formData
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Upload failed',
        details: result.details
      };
    }

    return result;
  } catch (error) {
    console.error('Photo upload error:', error);
    return {
      success: false,
      error: ERROR_MESSAGES.PHOTO_UPLOAD_FAILED
    };
  }
}

export async function uploadPhotoDraft(photoDataUrl: string): Promise<PhotoDraftResponse> {
  try {
    const formData = new FormData();

    // Convert base64 to file
    const file = dataURLtoFile(photoDataUrl, `photobooth-draft-${Date.now()}.jpg`);
    formData.append('file', file);

    const response = await fetch(API_CONFIG.ENDPOINTS.PHOTO_DRAFT_CREATE, {
      method: 'POST',
      headers: {
        'Authorization': API_CONFIG.API_KEY
      },
      body: formData
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Draft upload failed'
      };
    }

    return result;
  } catch (error) {
    console.error('Photo draft upload error:', error);
    return {
      success: false,
      error: ERROR_MESSAGES.PHOTO_UPLOAD_FAILED
    };
  }
}

export async function getDraftPhoto(): Promise<PhotoDraftResponse> {
  try {
    const response = await fetch(API_CONFIG.ENDPOINTS.PHOTO_DRAFT_GET, {
      method: 'GET',
      headers: {
        'Authorization': API_CONFIG.API_KEY
      }
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Failed to get draft photo'
      };
    }

    return result;
  } catch (error) {
    console.error('Get draft photo error:', error);
    return {
      success: false,
      error: ERROR_MESSAGES.NETWORK_ERROR
    };
  }
}