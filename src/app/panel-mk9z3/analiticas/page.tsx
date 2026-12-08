"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Visits {
  total: number;
  days: Record<string, number>;
  error?: string;
}

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

export default function AdminVisitas() {
  const [visits, setVisits] = useState<Visits | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/visits")
      .then((r) => r.json())
      .then((d) => setVisits(d))
      .catch(() => setVisits({ total: 0, days: {} }))
      .finally(() => setLoading(false));
  }, []);

  const days = visits?.days || {};
  const today = dayKey(new Date());
  const hoy = days[today] || 0;

  function sumLast(n: number) {
    let s = 0;
    for (let i = 0; i < n; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      s += days[dayKey(d)] || 0;
    }
    return s;
  }
  const semana = sumLast(7);
  const mes = sumLast(30);

  // Serie de los últimos 14 días para la mini-gráfica.
  const serie: { label: string; value: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    serie.push({ label: `${d.getDate()}`, value: days[dayKey(d)] || 0 });
  }
  const max = Math.max(1, ...serie.map((s) => s.value));

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-3xl font-extrabold">Visitas</h1>
      <p className="mt-2 text-ink/60">Cuántas personas entran a tu tienda (una por sesión).</p>
      <div className="mt-4 h-px w-16 bg-brand/70" />

      <div className="mt-6">
        <Link href="/panel-mk9z3" className="btn-secondary px-5 py-2 text-sm">← Panel</Link>
      </div>

      {loading ? (
        <p className="mt-8 flex items-center gap-2 text-sm text-ink/60">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand" />
          Cargando…
        </p>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Card label="Hoy" value={hoy} emoji="👀" />
            <Card label="Últimos 7 días" value={semana} emoji="📅" />
            <Card label="Últimos 30 días" value={mes} emoji="🗓️" />
            <Card label="Total histórico" value={visits?.total || 0} emoji="📈" />
          </div>

          <section className="mt-8 rounded-2xl border border-line bg-white p-6">
            <h2 className="font-display text-lg font-bold">Últimos 14 días</h2>
            {serie.every((s) => s.value === 0) ? (
              <p className="mt-4 text-sm text-ink/50">
                Aún no hay visitas registradas. Se empiezan a contar desde ahora; comparte tu enlace
                <b> miniko.com.co</b> y vuelve a mirar. 🙂
              </p>
            ) : (
              <div className="mt-6 flex items-end gap-1.5" style={{ height: 140 }}>
                {serie.map((s, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex w-full flex-1 items-end">
                      <div className="w-full rounded-t bg-brand/80" style={{ height: `${(s.value / max) * 100}%`, minHeight: s.value ? 4 : 0 }} title={`${s.value} visitas`} />
                    </div>
                    <span className="text-[9px] text-ink/40">{s.label}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="mt-6 rounded-2xl border border-line bg-mist/40 p-5 text-sm text-ink/70">
            <p className="font-semibold text-ink">¿Quieres más detalle?</p>
            <p className="mt-1">
              Para ver de dónde entran (Instagram, Google…), país, dispositivo y páginas más vistas,
              activa <b>Vercel Analytics</b> en tu proyecto de Vercel (pestaña “Analytics” → Enable).
              Aquí ves el conteo rápido de visitas; allá, el detalle completo.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

function Card({ label, value, emoji }: { label: string; value: number; emoji: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <div className="flex items-center gap-2">
        <span className="text-lg">{emoji}</span>
        <p className="text-[10px] font-semibold uppercase leading-tight tracking-wide text-ink/45">{label}</p>
      </div>
      <p className="mt-2 font-display text-2xl font-extrabold">{value.toLocaleString("es-CO")}</p>
    </div>
  );
}
