import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("streamly-theme") || "luxury",
  setTheme: (theme) => {
    localStorage.setItem("streamly-theme", theme);
    set({ theme });
  },
}));