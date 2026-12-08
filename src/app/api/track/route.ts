import { NextResponse } from "next/server";
import { bumpVisit } from "@/lib/visits";

// Registra una visita (lo llama el sitio público una vez por sesión).
export async function POST() {
  try {
    await bumpVisit();
  } catch {}
  return NextResponse.json({ ok: true });
}
