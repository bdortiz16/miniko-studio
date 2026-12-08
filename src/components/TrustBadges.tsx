// Señales de confianza (reducen dudas antes de comprar). Factuales.
const BADGES = [
  { icon: "🖐️", title: "Hecho a mano", desc: "Impreso en 3D y pintado a mano en Colombia" },
  { icon: "🔒", title: "Pago seguro", desc: "Nequi, PSE, Bancolombia y tarjetas (Wompi)" },
  { icon: "🚚", title: "Envíos a todo el país", desc: "Te llega a toda Colombia" },
  { icon: "😍", title: "Garantía de parecido", desc: "Apruebas el diseño antes de imprimir" },
];

export default function TrustBadges() {
  return (
    <section className="border-y border-line bg-white">
      <div className="container-x grid grid-cols-2 gap-4 py-6 lg:grid-cols-4">
        {BADGES.map((b) => (
          <div key={b.title} className="flex items-center gap-3">
            <span className="text-2xl">{b.icon}</span>
            <div className="min-w-0">
              <p className="text-sm font-bold leading-tight">{b.title}</p>
              <p className="text-xs leading-tight text-ink/55">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
