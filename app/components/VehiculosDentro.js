import { Visitante } from "../dominio/Visitante.js";
import { Residente } from "../dominio/Residente.js";
import { calcularCobro, crearReglasDeCobro } from "../lib/cobro";
import { ALERTAS } from "../lib/constantes";
import { formatearDuracion, formatearPesos } from "../lib/formato";

function alertaDeVehiculo(vehiculo, ahora) {
  const limite = ALERTAS[vehiculo.tipo];
  return limite && ahora - vehiculo.entrada >= limite
    ? vehiculo.tipo === "visitante"
      ? "Supera 4 h"
      : "Más de 48 h"
    : null;
}

export default function VehiculosDentro({
  vehiculosDentro,
  configuracion,
  horaActual,
  registrarSalida,
}) {
  if (vehiculosDentro.length === 0) {
    return (
      <p className="text-asfalto-400 py-8 text-center">
        No hay vehículos dentro. Registra la primera entrada en el formulario.
      </p>
    );
  }

  const reglas = crearReglasDeCobro(configuracion);

  return (
    <ul className="divide-y divide-asfalto-700">
      {vehiculosDentro.map((v) => {
        const dominio =
          v.tipo === "visitante" ? new Visitante(v) : new Residente(v);
        const cobroEstimado =
          dominio instanceof Visitante
            ? dominio.calcularCargo(reglas, horaActual)
            : 0;
        const alerta = alertaDeVehiculo(v, horaActual);

        return (
          <li
            key={v.id}
            className="py-3 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5"
          >
            <span className="font-display text-2xl tracking-widest w-28">
              {v.placa}
            </span>
            <span
              className={`text-xs rounded px-2 py-1 ${v.tipo === "visitante" ? "bg-linea text-asfalto-900" : "bg-asfalto-200 text-asfalto-900"}`}
            >
              {v.tipo}
            </span>
            <span className="text-asfalto-400 text-sm flex-1 min-w-36">
              Mz. {v.manzana} · Bloque {v.bloque} · Casa {v.casa}
              {v.tipo === "visitante" && (
                <>
                  <br />
                  Autoriza: {v.autorizadoPor}
                </>
              )}
            </span>
            <span className="tabular-nums text-lg">
              {formatearDuracion(horaActual - v.entrada)}
            </span>
            {alerta && (
              <span
                role="alert"
                className="rounded bg-lleno text-white px-2 py-1 text-xs font-semibold"
              >
                {alerta}
              </span>
            )}
            {v.tipo === "visitante" && configuracion.cobroActivado && (
              <span className="tabular-nums w-24 text-right">
                {formatearPesos(cobroEstimado)}
              </span>
            )}
            <button
              onClick={() => registrarSalida(v.id)}
              className="rounded-md border border-asfalto-400 px-3 py-2 min-h-11 hover:bg-asfalto-700 max-sm:w-full"
            >
              Registrar salida
            </button>
          </li>
        );
      })}
    </ul>
  );
}
