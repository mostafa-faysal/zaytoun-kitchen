import { NextResponse } from "next/server";
import { db, makeCode } from "@/lib/store";
import { TIMES, CAPACITY_PER_SLOT } from "@/lib/menuData";

// GET  /api/reservations?code=ZK-XXXXX -> look up one reservation
// POST /api/reservations               -> create (validates input, checks slot capacity)
export async function GET(request) {
  const code = new URL(request.url).searchParams.get("code")?.toUpperCase();
  if (!code) return NextResponse.json({ error: "code is required" }, { status: 400 });
  const found = db.reservations.find((r) => r.code === code);
  if (!found) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(found);
}

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const { name, phone, date, time, guests } = body ?? {};
  const errors = [];
  if (!name || String(name).trim().length < 2) errors.push("name is required");
  if (!phone || String(phone).replace(/\D/g, "").length < 7) errors.push("phone looks too short");
  if (!date || Number.isNaN(Date.parse(date))) errors.push("date is invalid");
  else if (new Date(date) < new Date(new Date().toDateString())) errors.push("date is in the past");
  if (!TIMES.includes(time)) errors.push("time must be one of " + TIMES.join(", "));
  const n = Number(guests);
  if (!Number.isInteger(n) || n < 1 || n > 8) errors.push("guests must be 1 to 8");
  if (errors.length) return NextResponse.json({ error: "Validation failed", details: errors }, { status: 422 });

  const taken = db.reservations.filter((r) => r.date === date && r.time === time).reduce((a, r) => a + r.guests, 0);
  if (taken + n > CAPACITY_PER_SLOT) {
    return NextResponse.json({ error: "That time is full. Please pick another.", seatsLeft: Math.max(0, CAPACITY_PER_SLOT - taken) }, { status: 409 });
  }
  const reservation = { code: makeCode(), name: String(name).trim(), phone: String(phone).trim(), date, time, guests: n, createdAt: new Date().toISOString() };
  db.reservations.push(reservation);
  return NextResponse.json(reservation, { status: 201 });
}
