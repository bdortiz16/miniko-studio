"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  description: string;
  priceCop: number;
  image: string;
  category?: string;
  stock?: number;
  emoji?: string;
  accent?: string;
}

function money(cop: number) {
  try {
    return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(cop);
  } catch {
    return `$${cop.toLocaleString("es-CO")}`;
  }
}

export default function FigurasGrandesPage() {
  const [products, setProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts((d.products || []).filter((p: Product) => p.category === "Figuras grandes")))
      .catch(() => setProducts([]));
  }, []);

  return (
    <div className="section">
      <div className="container-x">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Edición especial 🗿</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">Figuras grandes</h1>
          <div className="mx-auto mt-4 h-px w-16 bg-brand/70" />
          <p className="mx-auto mt-4 max-w-md text-ink/60">
            Piezas de gran formato, impresas en 3D y pintadas a mano. Elige una y haz tu pedido.
          </p>
        </header>

        {products === null ? (
          <div className="mt-12 flex justify-center">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-brand" />
          </div>
        ) : products.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-line bg-white p-8 text-center">
            <p className="text-4xl">🗿</p>
            <p className="mt-3 font-semibold">Muy pronto</p>
            <p className="mt-1 text-sm text-ink/55">Estamos preparando las figuras grandes disponibles.</p>
            <Link href="/pedido" className="btn-primary mt-6">Crear mi figura →</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <Link
                key={p.id}
                href={`/tienda/${p.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-lg"
              >
                <div
                  className="grid aspect-square w-full place-items-center overflow-hidden bg-mist"
                  style={p.image ? undefined : { background: `linear-gradient(135deg, ${p.accent || "#f1f1f2"}, #ffffff)` }}
                >
                  {p.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                  ) : (
                    <span className="text-7xl drop-shadow-sm">{p.emoji || "🗿"}</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-lg font-bold">{p.name}</h3>
                  {p.description && <p className="mt-1 line-clamp-2 text-sm text-ink/60">{p.description}</p>}
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="font-display text-xl font-extrabold">{money(p.priceCop)}</span>
                    <span className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-white transition group-hover:bg-black">
                      {p.stock === 0 ? "Agotado" : "Ordenar →"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
