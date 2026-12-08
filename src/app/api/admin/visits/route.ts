import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getVisits } from "@/lib/visits";

export async function GET(request: Request) {
  if (!isAdmin(request)) return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  return NextResponse.json(await getVisits());
}
