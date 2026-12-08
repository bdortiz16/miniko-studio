"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Wordmark } from "@/components/Header";
import AdminAssistant from "@/components/AdminAssistant";
import AdminIdle from "@/components/AdminIdle";
import AdminSessionGate from "@/components/AdminSessionGate";
import { MiGrid, MiBox, MiPeople, MiChart, MiTag, MiTicket, MiMail, MiGear, MiUser, MiBag, MiPaw, MiEye } from "@/components/MiniIcons";

const NAV = [
  { href: "/panel-mk9z3", label: "Dashboard", Icon: MiGrid },
  { href: "/panel-mk9z3/pedidos", label: "Pedidos", Icon: MiBox },
  { href: "/panel-mk9z3/tienda", label: "Tienda", Icon: MiBag },
  { href: "/panel-mk9z3/mascotas", label: "Mascotas NFC", Icon: MiPaw },
  { href: "/panel-mk9z3/clientes", label: "Clientes", Icon: MiPeople },
  { href: "/panel-mk9z3/contabilidad", label: "Contabilidad", Icon: MiChart },
  { href: "/panel-mk9z3/analiticas", label: "Visitas", Icon: MiEye },
  { href: "/panel-mk9z3/promociones", label: "Promociones", Icon: MiTicket },
  { href: "/panel-mk9z3/correos", label: "Correos", Icon: MiMail },
  { href: "/panel-mk9z3/precios", label: "Precios y envío", Icon: MiTag },
  { href: "/panel-mk9z3/perfil", label: "Perfil", Icon: MiUser },
  { href: "/panel-mk9z3/configuracion", label: "Configuración", Icon: MiGear },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  // La página de login no lleva el panel (aún no hay sesión).
  if (pathname === "/panel-mk9z3/login") {
    return <div className="min-h-screen bg-mist">{children}</div>;
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/panel-mk9z3/login");
  }

  return (
    <div className="flex min-h-screen bg-mist">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-white p-5 md:flex">
        <Link href="/panel-mk9z3" className="flex items-center gap-2">
          <Wordmark className="text-xl" />
          <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            admin
          </span>
        </Link>
        <nav className="mt-8 flex flex-col gap-1">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  active ? "bg-ink text-white" : "text-ink/70 hover:bg-mist"
                }`}
              >
                <n.Icon className="h-5 w-5" />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={logout}
          className="mt-auto rounded-xl border border-line px-3 py-2.5 text-sm font-semibold text-ink/70 transition hover:border-ink/30 hover:text-ink"
        >
          ← Cerrar sesión
        </button>
      </aside>

      {/* Contenido */}
      <div className="flex min-h-screen flex-1 flex-col">
        {/* Barra superior + menú (móvil), ambos fijos arriba */}
        <div className="sticky top-0 z-40 md:hidden">
          <div className="flex items-center justify-between border-b border-line bg-white px-5 py-3 pr-16">
            <Link href="/panel-mk9z3" className="flex items-center gap-2">
              <Wordmark className="text-lg" />
              <span className="rounded-full bg-ink px-2 py-0.5 text-[9px] font-bold uppercase text-white">admin</span>
            </Link>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menú"
              className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink"
            >
              <span className="text-xl leading-none">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>

          {/* Menú desplegable, pegado bajo la barra */}
          {menuOpen && (
            <div className="max-h-[75vh] overflow-y-auto border-b border-line bg-white shadow-xl">
              <nav className="grid grid-cols-2 gap-1 p-3">
                {NAV.map((n) => {
                  const active = pathname === n.href;
                  return (
                    <Link
                      key={n.href}
                      href={n.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                        active ? "bg-ink text-white" : "text-ink/70 hover:bg-mist"
                      }`}
                    >
                      <n.Icon className="h-5 w-5 shrink-0" />
                      <span className="truncate">{n.label}</span>
                    </Link>
                  );
                })}
                <button
                  onClick={() => { setMenuOpen(false); logout(); }}
                  className="col-span-2 mt-1 rounded-xl border border-line px-3 py-2.5 text-sm font-semibold text-ink/70"
                >
                  ← Cerrar sesión
                </button>
              </nav>
            </div>
          )}
        </div>

        <main className="flex-1 p-5 sm:p-10">{children}</main>
      </div>

      {/* Cada pestaña nueva debe iniciar sesión (clave + código) */}
      <AdminSessionGate />
      {/* Asistente global: campana + Funko con avisos de pedidos */}
      <AdminAssistant />
      {/* Cierre de sesión por inactividad (2 h) */}
      <AdminIdle />
    </div>
  );
}
