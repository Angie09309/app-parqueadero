"use client";

import { useEffect, useState } from "react";
import {
  CLAVE_ALMACENAMIENTO,
  CLAVE_ALMACENAMIENTO_ANTERIOR,
  DATOS_INICIALES,
} from "../lib/constantes";
import { normalizarConfiguracion } from "../lib/configuracion";
import { migrarDatosAnteriores } from "../lib/migracion";

export function useAlmacenParqueadero() {
  const [datos, setDatos] = useState(DATOS_INICIALES);
  const [datosCargados, setDatosCargados] = useState(false);
  const [horaActual, setHoraActual] = useState(Date.now());

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE_ALMACENAMIENTO);
      const anterior = localStorage.getItem(CLAVE_ALMACENAMIENTO_ANTERIOR);

      if (guardado) {
        const recuperado = JSON.parse(guardado);
        setDatos({
          ...DATOS_INICIALES,
          ...recuperado,
          configuracion: normalizarConfiguracion(recuperado.configuracion),
          vehiculos: Array.isArray(recuperado.vehiculos) ? recuperado.vehiculos : [],
        });
      } else if (anterior) {
        setDatos(migrarDatosAnteriores(JSON.parse(anterior)));
      }
    } catch {
      setDatos(DATOS_INICIALES);
    }
    setDatosCargados(true);
  }, []);

  useEffect(() => {
    if (!datosCargados) return;
    try {
      localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(datos));
    } catch {
      // El respaldo manual sigue disponible aunque localStorage falle.
    }
  }, [datos, datosCargados]);

  useEffect(() => {
    const reloj = setInterval(() => setHoraActual(Date.now()), 1000);
    return () => clearInterval(reloj);
  }, []);

  return { datos, setDatos, horaActual };
}
