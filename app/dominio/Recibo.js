export class Recibo {
  constructor({ vehiculo, salida, cobro = 0 }) {
    this.id = `recibo-${vehiculo.id}-${salida}`;
    this.placa = vehiculo.placa;
    this.tipo = vehiculo.tipo;
    this.entrada = vehiculo.entrada;
    this.salida = salida;
    this.cobro = cobro;
    this.manzana = vehiculo.manzana;
    this.bloque = vehiculo.bloque;
    this.casa = vehiculo.casa;
  }

  toJSON() {
    return { ...this };
  }
}
