import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Figuras grandes — Piezas 3D de gran formato",
  description:
    "Figuras grandes impresas en 3D y pintadas a mano. Piezas de colección y regalos especiales de gran formato. Envíos a toda Colombia.",
  alternates: { canonical: "/figuras-grandes" },
};

export default function FigurasGrandesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
