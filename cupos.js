import { Parqueadero } from "../dominio/Parqueadero.js";
import { PORCENTAJE_CASI_LLENO } from "./constantes.js";

export function calcularCupos(configuracion, vehiculosDentro) {
  const parqueadero = new Parqueadero({
    cupoVisitantes: configuracion.cupoVisitantes,
    cupoVisitantesAlta: configuracion.cupoVisitantesAlta,
  });
  const base = parqueadero.calcularCupos(vehiculosDentro, configuracion.temporadaAlta);
  const estadoOcupacion =
    base.cuposLibres <= 0
      ? "lleno"
      : base.porcentajeOcupacion >= PORCENTAJE_CASI_LLENO
        ? "casi"
        : "libre";

  return { ...base, estadoOcupacion };
}
