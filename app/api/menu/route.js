import { NextResponse } from "next/server";
import { MENU } from "@/lib/menuData";

// GET /api/menu            -> full menu
// GET /api/menu?q=lamb     -> filter by name
export async function GET(request) {
  const q = new URL(request.url).searchParams.get("q")?.toLowerCase().trim();
  const sections = MENU.map((s) => ({
    ...s,
    items: q ? s.items.filter((i) => i.name.toLowerCase().includes(q)) : s.items,
  })).filter((s) => s.items.length);
  return NextResponse.json({ currency: "EGP", sections });
}
