export const NOMBRE_CONJUNTO = "Caminos del Campo";

export const CLAVE_ALMACENAMIENTO = "parqueadero-caminos-del-campo-v3";
export const CLAVE_ALMACENAMIENTO_ANTERIOR = "parqueadero-caminos-del-campo-v2";

export const TIPOS_VEHICULO = ["visitante", "residente"];

export const FORMATO_PLACA = /^[A-Z]{3}\d{2,3}[A-Z0-9]?$/;

export const PORCENTAJE_CASI_LLENO = 0.85;
export const MILISEGUNDOS_VISIBLE_AVISO = 4000;

export const TOTAL_CUPOS = 120;
export const HORAS_GRATIS = 4;
export const TARIFA_POR_MINUTO = 50;
export const HORAS_ALERTA_VISITANTE = 4;
export const HORAS_ALERTA_RESIDENTE = 48;

export const CONFIGURACION_INICIAL = {
  totalCupos: TOTAL_CUPOS,
  cupoResidentes: 110,
  cupoResidentesAlta: 105,
  cupoVisitantes: 10,
  cupoVisitantesAlta: 15,
  temporadaAlta: false,
  cobroActivado: true,
  horasGratis: HORAS_GRATIS,
  tarifaPorMinuto: TARIFA_POR_MINUTO,
  pinAjustes: "1234",
};

export const DATOS_INICIALES = {
  configuracion: { ...CONFIGURACION_INICIAL },
  vehiculos: [],
};

export const ALERTAS = {
  visitante: HORAS_ALERTA_VISITANTE * 60 * 60 * 1000,
  residente: HORAS_ALERTA_RESIDENTE * 60 * 60 * 1000,
};
