"use client";

const items = [
  ["inicio", "Inicio", null],
  ["entrada", "Entrada", null],
  ["vehiculos", "Vehículos", "dentro"],
  ["historial", "Historial", "historial"],
  ["ajustes", "Ajustes", null],
];

export default function NavegacionInferior({ onCambiarPestaña }) {
  const irA = (id, pestaña) => {
    if (pestaña) onCambiarPestaña?.(pestaña);
    const destino = id === "historial" ? "vehiculos" : id;
    document.getElementById(destino)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-asfalto-700 bg-asfalto-900/95 backdrop-blur desktop:hidden" aria-label="Navegación principal">
      <div className="grid grid-cols-5 max-w-xl mx-auto">
        {items.map(([id, label, pestaña]) => (
          <button key={id} type="button" onClick={() => irA(id, pestaña)}
            className="min-h-14 px-1 text-xs text-asfalto-200 active:bg-asfalto-700">
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
