export class Vehiculo {
  constructor({ id, placa, manzana, bloque, casa, entrada, salida = null }) {
    this.id = id;
    this.placa = placa;
    this.manzana = manzana;
    this.bloque = bloque;
    this.casa = casa;
    this.entrada = entrada;
    this.salida = salida;
  }

  get tipo() {
    return "vehiculo";
  }

  get tiempoEstacionado() {
    const fin = this.salida ?? Date.now();
    return Math.max(0, fin - this.entrada);
  }

  calcularCargo() {
    throw new Error(
      "Vehiculo.calcularCargo() debe ser implementado por una subclase.",
    );
  }

  toJSON() {
    return {
      id: this.id,
      placa: this.placa,
      tipo: this.tipo,
      manzana: this.manzana,
      bloque: this.bloque,
      casa: this.casa,
      entrada: this.entrada,
      salida: this.salida,
    };
  }
}
