"use client";

import { useEffect } from "react";

// Cuenta una visita por sesión del navegador (no en cada recarga).
export default function VisitTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("mk_visit")) return;
      sessionStorage.setItem("mk_visit", "1");
    } catch {
      // sin sessionStorage igual contamos una vez por carga
    }
    fetch("/api/track", { method: "POST" }).catch(() => {});
  }, []);
  return null;
}
