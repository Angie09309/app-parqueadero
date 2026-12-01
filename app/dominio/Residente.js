import { Vehiculo } from "./Vehiculo.js";

export class Residente extends Vehiculo {
  get tipo() {
    return "residente";
  }

  calcularCargo() {
    return 0;
  }

  toJSON() {
    return { ...super.toJSON(), tipo: this.tipo, cobro: 0 };
  }
}
