import { create } from "zustand";

interface TemporalCameraStoreState {
  selectedImages: string[];
  
  addSelectedImage: (image: string) => void;
  clearImages: () => void;
}

// https://www.udemy.com/course/react-native-expo/learn/lecture/46476723
export const useCameraStore = create<TemporalCameraStoreState>()((set) => ({
  selectedImages: [],

  addSelectedImage: (image) => {
    set((state) => ({ selectedImages: [...state.selectedImages, image] }))
  },

  clearImages: () => set({ selectedImages: [] })
}))