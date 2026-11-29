import { create } from "zustand";

// Holds the last confirmed reservation so the page can show a confirmation card.
export const useReservationStore = create((set) => ({
  confirmed: null,
  setConfirmed: (confirmed) => set({ confirmed }),
  clear: () => set({ confirmed: null }),
}));
