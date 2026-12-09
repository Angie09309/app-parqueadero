import { Residente } from "./Residente.js";
import { Visitante } from "./Visitante.js";

export function hidratarVehiculo(datos) {
  return datos?.tipo === "visitante"
    ? new Visitante(datos)
    : new Residente(datos);
}
