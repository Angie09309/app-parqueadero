export class ControlDeAcceso {
  constructor(pin = "1234") {
    this.pin = String(pin || "");
  }

  validar(pinIngresado) {
    return String(pinIngresado ?? "") === this.pin;
  }

  cambiarPin(pinActual, nuevoPin) {
    if (!this.validar(pinActual)) {
      throw new Error("El PIN actual no es correcto.");
    }
    const nuevo = String(nuevoPin ?? "").trim();
    if (!/^\d{4,6}$/.test(nuevo)) {
      throw new Error("El nuevo PIN debe tener entre 4 y 6 dígitos.");
    }
    this.pin = nuevo;
    return this.pin;
  }
}
