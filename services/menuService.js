import { http } from "./http";

export const fetchMenu = (q) => http.get("/menu", { params: q ? { q } : {} }).then((r) => r.data);
