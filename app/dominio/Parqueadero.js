export class Parqueadero {
  static TOTAL_CUPOS = 120;
  static CUPOS_RESIDENTES_INICIALES = 110;
  static CUPOS_VISITANTES_INICIALES = 10;
  static CUPOS_VISITANTES_ALTA_INICIALES = 15;

  constructor({ cupoVisitantes = 10, cupoVisitantesAlta = 15 } = {}) {
    this.cupoVisitantes = this.#normalizarVisitantes(cupoVisitantes);
    this.cupoVisitantesAlta = this.#normalizarVisitantes(cupoVisitantesAlta);
  }

  #normalizarVisitantes(valor) {
    const n = Math.round(Number(valor));
    return Math.min(Parqueadero.TOTAL_CUPOS, Math.max(0, Number.isFinite(n) ? n : 0));
  }

  get cupoResidentes() {
    return Parqueadero.TOTAL_CUPOS - this.cupoVisitantes;
  }

  get cupoResidentesAlta() {
    return Parqueadero.TOTAL_CUPOS - this.cupoVisitantesAlta;
  }

  actualizarCuposVisitantes({ normal, alta } = {}) {
    if (normal !== undefined) this.cupoVisitantes = this.#normalizarVisitantes(normal);
    if (alta !== undefined) this.cupoVisitantesAlta = this.#normalizarVisitantes(alta);
    return this;
  }

  obtenerCupoVisitantes(temporadaAlta = false) {
    return temporadaAlta ? this.cupoVisitantesAlta : this.cupoVisitantes;
  }

  calcularCupos(vehiculosDentro, temporadaAlta = false) {
    const cupoVisitantes = this.obtenerCupoVisitantes(temporadaAlta);
    const cupoResidentes = temporadaAlta ? this.cupoResidentesAlta : this.cupoResidentes;
    const visitantesDentro = vehiculosDentro.filter((v) => v.tipo === "visitante").length;
    const residentesDentro = vehiculosDentro.filter((v) => v.tipo === "residente").length;
    const cuposLibresVisitantes = Math.max(0, cupoVisitantes - visitantesDentro);
    const cuposLibresResidentes = Math.max(0, cupoResidentes - residentesDentro);
    const cuposLibres = cuposLibresVisitantes + cuposLibresResidentes;
    const porcentajeOcupacion = (cupoVisitantes + cupoResidentes) ? vehiculosDentro.length / (cupoVisitantes + cupoResidentes) : 0;
    return {
      visitantesDentro,
      residentesDentro,
      cupoVisitantes,
      cupoResidentes,
      totalCupos: Parqueadero.TOTAL_CUPOS,
      cuposLibresVisitantes,
      cuposLibresResidentes,
      cuposLibres,
      porcentajeOcupacion,
    };
  }
}
