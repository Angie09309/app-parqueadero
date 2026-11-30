"use client";

import { useMemo, useState } from "react";
import { ControlDeAcceso } from "../dominio/ControlDeAcceso";
import { RespaldoLocal } from "../dominio/RespaldoLocal";
import { CLAVE_ALMACENAMIENTO, DATOS_INICIALES } from "../lib/constantes";
import { limitarCupo, normalizarConfiguracion } from "../lib/configuracion";

export function useConfiguracion(setDatos, configuracionActual) {
  const [pinIngresado, setPinIngresado] = useState("");
  const [pinDesbloqueado, setPinDesbloqueado] = useState(false);
  const [mensajeAjustes, setMensajeAjustes] = useState(null);
  const respaldo = useMemo(() => new RespaldoLocal(CLAVE_ALMACENAMIENTO), []);

  const avisar = (texto, esError = false) => {
    setMensajeAjustes({ texto, esError });
    window.setTimeout(() => setMensajeAjustes(null), 4000);
  };

  const desbloquearAjustes = (pin, configuracion) => {
    const acceso = new ControlDeAcceso(configuracion.pinAjustes);
    if (!acceso.validar(pin)) {
      avisar("PIN incorrecto.", true);
      return false;
    }
    setPinDesbloqueado(true);
    setPinIngresado("");
    return true;
  };

  const bloquearAjustes = () => setPinDesbloqueado(false);

  const cambiarConfiguracion = (campo, valor) =>
    setDatos((datos) => ({
      ...datos,
      configuracion: normalizarConfiguracion({ ...datos.configuracion, [campo]: valor }),
    }));

  const cambiarNumero = (campo) => (evento) => {
    const valor = Math.max(0, parseInt(evento.target.value || "0", 10));
    if (campo === "cupoVisitantes" || campo === "cupoVisitantesAlta") {
      cambiarConfiguracion(campo, limitarCupo(valor));
      return;
    }
    cambiarConfiguracion(campo, valor);
  };

  const cambiarPin = (pinActual, nuevoPin) => (event) => {
    event?.preventDefault();
    try {
      const acceso = new ControlDeAcceso(configuracionActual.pinAjustes);
      const pin = acceso.cambiarPin(pinActual, nuevoPin);
      setDatos((datos) => ({
        ...datos,
        configuracion: { ...datos.configuracion, pinAjustes: pin },
      }));
      avisar("PIN actualizado correctamente.");
    } catch (error) {
      avisar(error.message, true);
    }
  };

  const borrarTodosLosRegistros = () => {
    if (confirm("¿Borrar todos los registros y volver a la configuración inicial?")) {
      setDatos({ ...DATOS_INICIALES, configuracion: { ...DATOS_INICIALES.configuracion } });
      avisar("Registros y configuración restablecidos.");
    }
  };

  const exportarRespaldo = (datos) => {
    respaldo.descargar(datos);
    avisar("Respaldo exportado correctamente.");
  };

  const importarRespaldo = (archivo) => {
    if (!archivo) return;
    if (!confirm("Esto reemplaza los vehículos y la configuración actuales. ¿Importar el respaldo?")) return;
    respaldo.leerArchivo(archivo)
      .then((datosImportados) => {
        setDatos({
          configuracion: normalizarConfiguracion(datosImportados.configuracion),
          vehiculos: Array.isArray(datosImportados.vehiculos) ? datosImportados.vehiculos : [],
        });
        avisar("Respaldo importado correctamente.");
      })
      .catch((error) => avisar(error.message || "No se pudo importar el respaldo.", true));
  };

  return {
    pinIngresado,
    setPinIngresado,
    pinDesbloqueado,
    desbloquearAjustes,
    bloquearAjustes,
    cambiarConfiguracion,
    cambiarNumero,
    cambiarPin,
    borrarTodosLosRegistros,
    exportarRespaldo,
    importarRespaldo,
    mensajeAjustes,
  };
}
