import { supabaseAdmin, SUPABASE_BUCKET } from "@/lib/supabase";

// Contador simple de visitas, guardado en Supabase (config/visits.json).
// Cuenta una visita por sesión del navegador (aprox. visitantes).
const PATH = "config/visits.json";

export interface Visits {
  total: number;
  days: Record<string, number>; // "YYYY-MM-DD" -> visitas
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function getVisits(): Promise<Visits> {
  if (!supabaseAdmin) return { total: 0, days: {} };
  const { data, error } = await supabaseAdmin.storage.from(SUPABASE_BUCKET).download(PATH);
  if (error || !data) return { total: 0, days: {} };
  try {
    const v = JSON.parse(await data.text());
    return { total: Number(v.total) || 0, days: v.days && typeof v.days === "object" ? v.days : {} };
  } catch {
    return { total: 0, days: {} };
  }
}

export async function bumpVisit(): Promise<void> {
  if (!supabaseAdmin) return;
  const v = await getVisits();
  v.total += 1;
  const t = today();
  v.days[t] = (v.days[t] || 0) + 1;
  // Conserva solo ~120 días para no crecer sin fin.
  const keys = Object.keys(v.days).sort();
  if (keys.length > 120) for (const k of keys.slice(0, keys.length - 120)) delete v.days[k];
  await supabaseAdmin.storage
    .from(SUPABASE_BUCKET)
    .upload(PATH, Buffer.from(JSON.stringify(v)), { contentType: "application/json", upsert: true, cacheControl: "0" });
}
