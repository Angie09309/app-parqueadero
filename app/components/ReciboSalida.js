import { formatearDuracion, formatearPesos } from "../lib/formato";

export default function ReciboSalida({ recibo, cobroActivado, cerrarRecibo }) {
  if (!recibo) return null;
  const textoCobro =
    recibo.tipo === "residente"
      ? "Residente: sin cobro"
      : cobroActivado
        ? formatearPesos(recibo.cobro)
        : "Cobro desactivado";

  return (
    <div
      className="fixed inset-0 bg-black/70 grid place-items-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Salida registrada"
    >
      <div className="bg-asfalto-800 border border-asfalto-600 rounded-lg p-6 w-full max-w-sm text-center space-y-3">
        <p className="text-asfalto-400">Salida registrada</p>
        <p className="font-display text-4xl tracking-widest">{recibo.placa}</p>
        <p>
          Tiempo en el conjunto:{" "}
          <b className="tabular-nums">
            {formatearDuracion(recibo.salida - recibo.entrada)}
          </b>
        </p>
        <p className="text-2xl sm:text-3xl font-bold">{textoCobro}</p>
        <button
          onClick={cerrarRecibo}
          className="w-full rounded-md bg-linea text-asfalto-900 font-bold py-3 min-h-11"
        >
          Listo
        </button>
      </div>
    </div>
  );
}
