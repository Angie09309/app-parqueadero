"use client";

import { useRef, useState } from "react";
import { CLASES_CAMPO, CLASES_ETIQUETA, CLASES_TARJETA } from "./estilos";
import { TOTAL_CUPOS } from "../lib/constantes";

export default function PanelConfiguracion({
  configuracion, pinIngresado, setPinIngresado, pinDesbloqueado,
  desbloquearAjustes, bloquearAjustes, cambiarConfiguracion, cambiarNumero,
  cambiarPin, borrarTodosLosRegistros, exportarRespaldo, importarRespaldo,
  mensajeAjustes,
  datos,
}) {
  const archivoRef = useRef(null);
  const [pinActual, setPinActual] = useState("");
  const [nuevoPin, setNuevoPin] = useState("");

  if (!pinDesbloqueado) {
    return (
      <section className={`${CLASES_TARJETA} space-y-4`}>
        <h2 className="text-xl font-semibold">Ajustes protegidos</h2>
        <p className="text-sm text-asfalto-400">Ingresa el PIN para modificar cupos, cobro, respaldos y seguridad.</p>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); desbloquearAjustes(pinIngresado, configuracion); }}>
          <label htmlFor="pin-ajustes" className={CLASES_ETIQUETA}>PIN</label>
          <input id="pin-ajustes" type="password" inputMode="numeric" maxLength={6}
            className={CLASES_CAMPO} value={pinIngresado}
            onChange={(e) => setPinIngresado(e.target.value)} placeholder="PIN de 4 a 6 dígitos" />
          <button type="submit" className="w-full rounded-md bg-linea text-asfalto-900 font-bold py-3">
            Entrar a Ajustes
          </button>
        </form>

        <p className="text-xs text-asfalto-400 text-center">
          Nota para la profesora: la clave de Ajustes es <b className="text-asfalto-200">1234</b>
        </p>
        
        {mensajeAjustes && <p className={`text-sm ${mensajeAjustes.esError ? "text-lleno" : "text-libre"}`}>{mensajeAjustes.texto}</p>}
      </section>
    );
  }

  return (
    <section className={`${CLASES_TARJETA} space-y-4`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Configuración</h2>
        <button type="button" onClick={bloquearAjustes} className="text-sm text-asfalto-400 underline min-h-11">Bloquear</button>
      </div>

      <div className="rounded-md border border-asfalto-600 p-3 text-sm">
        <p className="font-semibold">120 cupos totales</p>
        <p className="text-asfalto-400">Los cupos de residentes se calculan automáticamente para completar los 120.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className={CLASES_ETIQUETA} htmlFor="cupo-residentes">Residentes normal</label>
          <input id="cupo-residentes" type="number" className={CLASES_CAMPO} value={configuracion.cupoResidentes} readOnly />
        </div>
        <div>
          <label className={CLASES_ETIQUETA} htmlFor="cupo-visitantes">Visitantes normal</label>
          <input id="cupo-visitantes" type="number" min="0" max={TOTAL_CUPOS} className={CLASES_CAMPO}
            value={configuracion.cupoVisitantes} onChange={cambiarNumero("cupoVisitantes")} />
        </div>
        <div>
          <label className={CLASES_ETIQUETA} htmlFor="cupo-visitantes-alta">Visitantes temporada alta</label>
          <input id="cupo-visitantes-alta" type="number" min="0" max={TOTAL_CUPOS} className={CLASES_CAMPO}
            value={configuracion.cupoVisitantesAlta} onChange={cambiarNumero("cupoVisitantesAlta")} />
        </div>
        <div className="sm:col-span-3 text-sm text-asfalto-400">
          Residentes en temporada alta: <b className="text-asfalto-200">{TOTAL_CUPOS - Number(configuracion.cupoVisitantesAlta)}</b>
        </div>
      </div>

      <label className="flex items-center gap-3 min-h-11">
        <input type="checkbox" className="h-5 w-5 accent-[#f2c230]" checked={configuracion.temporadaAlta}
          onChange={(e) => cambiarConfiguracion("temporadaAlta", e.target.checked)} />
        Temporada alta
      </label>

      <label className="flex items-center gap-3 min-h-11">
        <input type="checkbox" className="h-5 w-5 accent-[#f2c230]" checked={configuracion.cobroActivado}
          onChange={(e) => cambiarConfiguracion("cobroActivado", e.target.checked)} />
        Cobrar a visitantes
      </label>

      {configuracion.cobroActivado && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={CLASES_ETIQUETA} htmlFor="tarifa-por-minuto">Tarifa por minuto (COP)</label>
            <input id="tarifa-por-minuto" type="number" min="0" step="10" className={CLASES_CAMPO}
              value={configuracion.tarifaPorMinuto} onChange={cambiarNumero("tarifaPorMinuto")} />
          </div>
          <div>
            <label className={CLASES_ETIQUETA} htmlFor="horas-gratis">Horas gratis</label>
            <input id="horas-gratis" type="number" min="0" step="1" className={CLASES_CAMPO}
              value={configuracion.horasGratis} onChange={cambiarNumero("horasGratis")} />
          </div>
        </div>
      )}

      <div className="border-t border-asfalto-700 pt-4 space-y-3">
        <h3 className="font-semibold">PIN de Ajustes</h3>
        <form onSubmit={cambiarPin(pinActual, nuevoPin)} className="grid gap-2">
          <input type="password" inputMode="numeric" maxLength={6} className={CLASES_CAMPO}
            value={pinActual} onChange={(e) => setPinActual(e.target.value)} placeholder="PIN actual" />
          <input type="password" inputMode="numeric" maxLength={6} className={CLASES_CAMPO}
            value={nuevoPin} onChange={(e) => setNuevoPin(e.target.value)} placeholder="Nuevo PIN (4-6 dígitos)" />
          <button className="rounded-md border border-asfalto-400 px-3 py-2 min-h-11">Cambiar PIN</button>
        </form>
      </div>

      <div className="border-t border-asfalto-700 pt-4 space-y-2">
        <h3 className="font-semibold">Respaldos</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button type="button" onClick={() => exportarRespaldo(datos)}
            className="rounded-md border border-asfalto-400 px-3 py-2 min-h-11">Exportar respaldo</button>
          <button type="button" onClick={() => archivoRef.current?.click()}
            className="rounded-md border border-asfalto-400 px-3 py-2 min-h-11">Importar respaldo</button>
        </div>
        <input ref={archivoRef} type="file" accept="application/json,.json" className="hidden"
          onChange={(e) => { importarRespaldo(e.target.files?.[0]); e.target.value = ""; }} />
      </div>

      <button type="button" onClick={borrarTodosLosRegistros} className="text-sm text-asfalto-400 underline min-h-11">
        Borrar todos los registros
      </button>

      {mensajeAjustes && <p className={`text-sm ${mensajeAjustes.esError ? "text-lleno" : "text-libre"}`}>{mensajeAjustes.texto}</p>}
    </section>
  );
}
