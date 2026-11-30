import { ReglasDeCobro } from "../dominio/ReglasDeCobro.js";
import { Visitante } from "../dominio/Visitante.js";

export function crearReglasDeCobro(configuracion) {
  return new ReglasDeCobro({
    cobroActivado: configuracion.cobroActivado,
    horasGratis: configuracion.horasGratis,
    tarifaPorMinuto: configuracion.tarifaPorMinuto,
  });
}

export function calcularCobro(configuracion, horaEntrada, horaSalida) {
  const reglas = crearReglasDeCobro(configuracion);
  const visitante = new Visitante({
    id: "calculo",
    placa: "CALCULO",
    manzana: "",
    bloque: "",
    casa: "",
    autorizadoPor: "",
    entrada: horaEntrada,
    salida: horaSalida,
  });
  return visitante.calcularCargo(reglas, horaSalida);
}

export function calcularTotalRecaudado(historialSalidas) {
  return historialSalidas.reduce((suma, vehiculo) => suma + (Number(vehiculo.cobro) || 0), 0);
}
