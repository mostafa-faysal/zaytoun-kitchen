import { create } from "zustand";

// UI state only: search text and the active category. Server data comes from React Query (hooks/useMenu).
export const useMenuStore = create((set) => ({
  query: "",
  category: "all",
  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
}));
