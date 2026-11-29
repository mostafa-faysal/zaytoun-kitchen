import { create } from "zustand";

// UI state only: the search text. Server data comes from React Query (hooks/useMenu).
export const useMenuStore = create((set) => ({
  query: "",
  setQuery: (query) => set({ query }),
}));
