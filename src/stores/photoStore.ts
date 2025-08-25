import { create } from 'zustand';

interface PhotoState {
  capturedPhoto: string;
  isUploading: boolean;
  uploadSuccess: boolean;
  uploadError: string | null;
  setCapturedPhoto: (photo: string) => void;
  clearPhoto: () => void;
  setUploadStatus: (status: { isUploading?: boolean; uploadSuccess?: boolean; uploadError?: string | null }) => void;
  resetUploadState: () => void;
}

export const usePhotoStore = create<PhotoState>((set) => ({
  capturedPhoto: '',
  isUploading: false,
  uploadSuccess: false,
  uploadError: null,
  setCapturedPhoto: (photo) => set({ capturedPhoto: photo }),
  clearPhoto: () => set({ capturedPhoto: '', uploadSuccess: false, uploadError: null }),
  setUploadStatus: (status) => set((state) => ({ ...state, ...status })),
  resetUploadState: () => set({ isUploading: false, uploadSuccess: false, uploadError: null }),
}));