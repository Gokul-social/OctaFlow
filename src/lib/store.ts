import { create } from "zustand";

interface AppState {
  isConnected: boolean;
  address: string | null;
  setConnection: (isConnected: boolean, address: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isConnected: false,
  address: null,
  setConnection: (isConnected, address) => set({ isConnected, address }),
}));

