import { Vehiculo } from "./Vehiculo.js";

export class Visitante extends Vehiculo {
  constructor({ autorizadoPor = "", ...datos }) {
    super(datos);
    this.autorizadoPor = autorizadoPor;
  }

  get tipo() {
    return "visitante";
  }

  calcularCargo(reglasDeCobro, ahora = Date.now()) {
    if (!reglasDeCobro) return 0;
    const fin = this.salida ?? ahora;
    const minutosEstacionado = Math.max(
      0,
      Math.ceil((fin - this.entrada) / 60000),
    );
    return reglasDeCobro.calcularCargo(minutosEstacionado);
  }

  toJSON() {
    return {
      ...super.toJSON(),
      tipo: this.tipo,
      autorizadoPor: this.autorizadoPor,
      cobro: this.cobro ?? 0,
    };
  }
}
