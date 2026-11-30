"use client";

import { useState } from "react";
import { calcularTotalRecaudado } from "../lib/cobro";
import { formatearPesos } from "../lib/formato";
import { CLASES_TARJETA } from "./estilos";
import HistorialSalidas from "./HistorialSalidas";
import VehiculosDentro from "./VehiculosDentro";

export default function ListadoVehiculos({
  vehiculosDentro,
  historialSalidas,
  configuracion,
  horaActual,
  registrarSalida,
  pestañaActiva,
  onCambiarPestaña,
}) {
  const [pestañaInterna, setPestañaInterna] = useState("dentro");
  const activa = pestañaActiva ?? pestañaInterna;
  const cambiarPestaña = onCambiarPestaña ?? setPestañaInterna;
  const pestañas = [
    ["dentro", `Dentro (${vehiculosDentro.length})`],
    ["historial", `Historial (${historialSalidas.length})`],
  ];

  return (
    <section className={CLASES_TARJETA}>
      <div className="flex flex-wrap items-center gap-2 mb-4" role="tablist">
        {pestañas.map(([clave, titulo]) => (
          <button key={clave} role="tab" aria-selected={activa === clave}
            onClick={() => cambiarPestaña(clave)}
            className={`rounded-md px-4 py-2 min-h-11 ${activa === clave ? "bg-asfalto-600 font-semibold" : "text-asfalto-400"}`}>
            {titulo}
          </button>
        ))}
        <span className="sm:ml-auto text-sm text-asfalto-400">
          Recaudo: <b className="text-asfalto-200">{formatearPesos(calcularTotalRecaudado(historialSalidas))}</b>
        </span>
      </div>
      {activa === "dentro"
        ? <VehiculosDentro vehiculosDentro={vehiculosDentro} configuracion={configuracion} horaActual={horaActual} registrarSalida={registrarSalida} />
        : <HistorialSalidas historialSalidas={historialSalidas} />}
    </section>
  );
}
