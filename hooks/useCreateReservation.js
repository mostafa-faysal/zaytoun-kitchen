import { useMutation } from "@tanstack/react-query";
import { createReservation } from "@/services/reservationService";
import { useReservationStore } from "@/stores/useReservationStore";

export function useCreateReservation() {
  const setConfirmed = useReservationStore((s) => s.setConfirmed);
  return useMutation({ mutationFn: createReservation, onSuccess: setConfirmed });
}
