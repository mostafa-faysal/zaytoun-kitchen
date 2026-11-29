// In-memory store (demo). Lives on globalThis so it survives hot reloads; resets on a serverless cold start.
const g = globalThis;
if (!g.__zaytoun) g.__zaytoun = { reservations: [] };
export const db = g.__zaytoun;
export function makeCode() {
  return "ZK-" + Math.random().toString(36).slice(2, 7).toUpperCase();
}
