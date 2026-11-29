import { http } from "./http";

export const createReservation = (payload) => http.post("/reservations", payload).then((r) => r.data);
export const getReservation = (code) => http.get("/reservations", { params: { code } }).then((r) => r.data);
