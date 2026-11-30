import { CONFIGURACION_INICIAL, TOTAL_CUPOS } from "./constantes.js";

export function limitarCupo(valor) {
  const n = Math.round(Number(valor));
  return Math.min(TOTAL_CUPOS, Math.max(0, Number.isFinite(n) ? n : 0));
}

export function normalizarConfiguracion(parcial = {}) {
  const mezclada = { ...CONFIGURACION_INICIAL, ...parcial, totalCupos: TOTAL_CUPOS };
  const cupoVisitantes = limitarCupo(mezclada.cupoVisitantes);
  const cupoVisitantesAlta = limitarCupo(mezclada.cupoVisitantesAlta);

  return {
    ...mezclada,
    cupoVisitantes,
    cupoVisitantesAlta,
    cupoResidentes: TOTAL_CUPOS - cupoVisitantes,
    cupoResidentesAlta: TOTAL_CUPOS - cupoVisitantesAlta,
  };
}
