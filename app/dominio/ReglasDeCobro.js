export class ReglasDeCobro {
  constructor({
    cobroActivado = true,
    horasGratis = 4,
    tarifaPorMinuto = 50,
  } = {}) {
    this.cobroActivado = Boolean(cobroActivado);
    this.horasGratis = Math.max(0, Number(horasGratis));
    this.tarifaPorMinuto = Math.max(0, Number(tarifaPorMinuto));
  }

  get minutosGratis() {
    return this.horasGratis * 60;
  }

  calcularCargo(minutosEstacionado) {
    if (!this.cobroActivado) return 0;

    const minutos = Math.max(0, Math.ceil(Number(minutosEstacionado) || 0));
    const minutosExcedentes = Math.max(0, minutos - this.minutosGratis);
    return minutosExcedentes * this.tarifaPorMinuto;
  }

  toJSON() {
    return {
      cobroActivado: this.cobroActivado,
      horasGratis: this.horasGratis,
      tarifaPorMinuto: this.tarifaPorMinuto,
    };
  }
}
