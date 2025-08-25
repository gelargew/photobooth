import { create } from 'zustand';

interface WebcamState {
  isWebcamActive: boolean;
  isLoading: boolean;
  error: string | null;
  countdown: number | null;
  isCapturing: boolean;
  setWebcamActive: (active: boolean) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCountdown: (countdown: number | null | ((prev: number | null) => number | null)) => void;
  setCapturing: (capturing: boolean) => void;
  resetWebcamState: () => void;
}

export const useWebcamStore = create<WebcamState>((set) => ({
  isWebcamActive: false,
  isLoading: false,
  error: null,
  countdown: null,
  isCapturing: false,
  setWebcamActive: (active) => set({ isWebcamActive: active }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  setCountdown: (countdown) => set((state) => ({ 
    countdown: typeof countdown === 'function' ? countdown(state.countdown) : countdown 
  })),
  setCapturing: (capturing) => set({ isCapturing: capturing }),
  resetWebcamState: () => set({
    isWebcamActive: false,
    isLoading: false,
    error: null,
    countdown: null,
    isCapturing: false,
  }),
}));