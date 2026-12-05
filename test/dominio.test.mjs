import test from "node:test";
import assert from "node:assert/strict";
import { Visitante } from "../app/dominio/Visitante.js";
import { Residente } from "../app/dominio/Residente.js";
import { ReglasDeCobro } from "../app/dominio/ReglasDeCobro.js";
import { Parqueadero } from "../app/dominio/Parqueadero.js";
import { ControlDeAcceso } from "../app/dominio/ControlDeAcceso.js";
import { Recibo } from "../app/dominio/Recibo.js";
import { hidratarVehiculo } from "../app/dominio/hidratarVehiculo.js";
import { normalizarConfiguracion } from "../app/lib/configuracion.js";

const reglas = new ReglasDeCobro({
  cobroActivado: true,
  horasGratis: 4,
  tarifaPorMinuto: 50,
});

function visitanteConMinutos(minutos) {
  const entrada = 0;
  const salida = minutos * 60 * 1000;
  return new Visitante({
    id: "v",
    placa: "ABC123",
    manzana: "1",
    bloque: "1",
    casa: "1",
    autorizadoPor: "Residente",
    entrada,
    salida,
  });
}

// CA4: 10 casos sobre Visitante.calcularCargo()
test("CA4.01: 0 minutos = $0", () => assert.equal(visitanteConMinutos(0).calcularCargo(reglas, 0), 0));
test("CA4.02: 1 minuto = $0", () => assert.equal(visitanteConMinutos(1).calcularCargo(reglas), 0));
test("CA4.03: 239 minutos = $0", () => assert.equal(visitanteConMinutos(239).calcularCargo(reglas), 0));
test("CA4.04: 240 minutos = $0", () => assert.equal(visitanteConMinutos(240).calcularCargo(reglas), 0));
test("CA4.05: 241 minutos = $50", () => assert.equal(visitanteConMinutos(241).calcularCargo(reglas), 50));
test("CA4.06: 242 minutos = $100", () => assert.equal(visitanteConMinutos(242).calcularCargo(reglas), 100));
test("CA4.07: 250 minutos = $500", () => assert.equal(visitanteConMinutos(250).calcularCargo(reglas), 500));
test("CA4.08: 300 minutos = $3.000", () => assert.equal(visitanteConMinutos(300).calcularCargo(reglas), 3000));
test("CA4.09: 360 minutos = $6.000", () => assert.equal(visitanteConMinutos(360).calcularCargo(reglas), 6000));
test("CA4.10: cobro desactivado = $0", () => {
  const sinCobro = new ReglasDeCobro({ cobroActivado: false, horasGratis: 4, tarifaPorMinuto: 50 });
  assert.equal(visitanteConMinutos(500).calcularCargo(sinCobro), 0);
});

// CA2/CA3/CA5: cupos
test("CA2: configuración normal = 110 residentes + 10 visitantes = 120", () => {
  const parqueadero = new Parqueadero({ cupoVisitantes: 10, cupoVisitantesAlta: 15 });
  assert.equal(parqueadero.cupoResidentes, 110);
  assert.equal(parqueadero.cupoVisitantes, 10);
  assert.equal(parqueadero.cupoResidentes + parqueadero.cupoVisitantes, 120);
});

test("CA3: temporada alta = 105 residentes + 15 visitantes = 120", () => {
  const parqueadero = new Parqueadero({ cupoVisitantes: 10, cupoVisitantesAlta: 15 });
  assert.equal(parqueadero.cupoResidentesAlta, 105);
  assert.equal(parqueadero.cupoVisitantesAlta, 15);
});

test("CA5: al aumentar visitantes, residentes se recalculan para mantener 120", () => {
  const parqueadero = new Parqueadero({ cupoVisitantes: 10, cupoVisitantesAlta: 15 });
  parqueadero.actualizarCuposVisitantes({ normal: 20 });
  assert.equal(parqueadero.cupoResidentes, 100);
  assert.equal(parqueadero.cupoResidentes + parqueadero.cupoVisitantes, 120);
});

test("CA5: cálculo de cupos descuenta vehículos de cada tipo", () => {
  const parqueadero = new Parqueadero({ cupoVisitantes: 10, cupoVisitantesAlta: 15 });
  const vehiculos = [
    new Residente({ id: "r1", placa: "AAA111", manzana: "1", bloque: "1", casa: "1", entrada: 0 }),
    new Residente({ id: "r2", placa: "AAA112", manzana: "1", bloque: "1", casa: "2", entrada: 0 }),
    new Visitante({ id: "v1", placa: "BBB111", manzana: "1", bloque: "1", casa: "3", autorizadoPor: "Ana", entrada: 0 }),
  ];
  const cupos = parqueadero.calcularCupos(vehiculos, false);
  assert.equal(cupos.cuposLibresResidentes, 108);
  assert.equal(cupos.cuposLibresVisitantes, 9);
  assert.equal(cupos.cuposLibres, 117);
});

test("Residente.calcularCargo siempre es 0", () => {
  const residente = new Residente({ id: "r", placa: "CCC111", manzana: "1", bloque: "1", casa: "1", entrada: 0, salida: 9 * 60 * 60 * 1000 });
  assert.equal(residente.calcularCargo(), 0);
});

test("hidratarVehiculo reconstruye Visitante y Residente", () => {
  const visitante = hidratarVehiculo({ id: "v", tipo: "visitante", placa: "ABC123", manzana: "1", bloque: "1", casa: "1", autorizadoPor: "Ana", entrada: 0 });
  const residente = hidratarVehiculo({ id: "r", tipo: "residente", placa: "XYZ123", manzana: "1", bloque: "1", casa: "2", entrada: 0 });
  assert.equal(visitante instanceof Visitante, true);
  assert.equal(residente instanceof Residente, true);
});

test("ControlDeAcceso valida y cambia el PIN", () => {
  const acceso = new ControlDeAcceso("1234");
  assert.equal(acceso.validar("1234"), true);
  assert.equal(acceso.validar("0000"), false);
  assert.equal(acceso.cambiarPin("1234", "5678"), "5678");
  assert.throws(() => acceso.cambiarPin("1234", "9999"), /PIN actual/);
  assert.throws(() => acceso.cambiarPin("5678", "12"), /4 y 6 dígitos/);
});

test("Recibo conserva placa, tipo y cobro", () => {
  const recibo = new Recibo({
    vehiculo: { id: "v1", placa: "ABC123", tipo: "visitante", entrada: 0, manzana: "1", bloque: "1", casa: "2" },
    salida: 1000,
    cobro: 50,
  });
  assert.equal(recibo.placa, "ABC123");
  assert.equal(recibo.cobro, 50);
  assert.match(recibo.id, /^recibo-v1-1000$/);
});

test("normalizarConfiguracion recalcula residentes para completar 120", () => {
  const configuracion = normalizarConfiguracion({ cupoVisitantes: 20, cupoVisitantesAlta: 30 });
  assert.equal(configuracion.cupoResidentes, 100);
  assert.equal(configuracion.cupoResidentesAlta, 90);
  assert.equal(configuracion.totalCupos, 120);
});
