import { CONFIGURACION_INICIAL, DATOS_INICIALES, HORAS_GRATIS, TARIFA_POR_MINUTO } from "./constantes.js";
import { normalizarConfiguracion } from "./configuracion.js";

export function migrarDatosAnteriores(datosAnteriores = {}) {
  const anterior = datosAnteriores.config || datosAnteriores.configuracion || {};
  const configuracion = {
    ...CONFIGURACION_INICIAL,
    ...anterior,
  };

  if (anterior.tarifaPorHora !== undefined && anterior.tarifaPorMinuto === undefined) {
    configuracion.tarifaPorMinuto = TARIFA_POR_MINUTO;
  }
  if (anterior.minutosGratuitos !== undefined && anterior.horasGratis === undefined) {
    configuracion.horasGratis = HORAS_GRATIS;
  }

  const vehiculos = (datosAnteriores.vehiculos || []).map((v) => ({
    ...v,
    casa: v.casa ?? v.apto ?? "",
    manzana: v.manzana ?? "",
    bloque: v.bloque ?? "",
    autorizadoPor: v.autorizadoPor ?? "",
  }));

  return {
    ...DATOS_INICIALES,
    configuracion: normalizarConfiguracion(configuracion),
    vehiculos,
  };
}
