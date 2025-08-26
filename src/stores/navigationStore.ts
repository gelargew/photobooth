import { create } from 'zustand';

export type PageType = 'landing' | 'webcam' | 'preview' | 'finish' | 'edit-landing' | 'edit' | 'edit-finish';

interface NavigationState {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  navigateToLanding: () => void;
  navigateToWebcam: () => void;
  navigateToPreview: () => void;
  navigateToFinish: () => void;
  navigateToEditLanding: () => void;
  navigateToEdit: () => void;
  navigateToEditFinish: () => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  currentPage: 'landing',
  setCurrentPage: (page) => set({ currentPage: page }),
  navigateToLanding: () => set({ currentPage: 'landing' }),
  navigateToWebcam: () => set({ currentPage: 'webcam' }),
  navigateToPreview: () => set({ currentPage: 'preview' }),
  navigateToFinish: () => set({ currentPage: 'finish' }),
  navigateToEditLanding: () => set({ currentPage: 'edit-landing' }),
  navigateToEdit: () => set({ currentPage: 'edit' }),
  navigateToEditFinish: () => set({ currentPage: 'edit-finish' }),
}));