import {
  formatearDuracion,
  formatearFechaHora,
  formatearPesos,
} from "../lib/formato";

export default function HistorialSalidas({ historialSalidas }) {
  if (historialSalidas.length === 0)
    return (
      <p className="text-asfalto-400 py-8 text-center">
        Aún no hay salidas registradas.
      </p>
    );
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm whitespace-nowrap">
        <thead className="text-asfalto-400 text-left">
          <tr>
            <th className="py-2 pr-4">Placa</th>
            <th className="pr-4">Tipo</th>
            <th className="pr-4">Entrada</th>
            <th className="pr-4">Salida</th>
            <th className="pr-4">Tiempo</th>
            <th className="text-right">Cobro</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-asfalto-700">
          {historialSalidas.map((v) => (
            <tr key={v.id}>
              <td className="py-2 pr-4 font-semibold">{v.placa}</td>
              <td className="pr-4 capitalize">{v.tipo}</td>
              <td className="pr-4">{formatearFechaHora(v.entrada)}</td>
              <td className="pr-4">{formatearFechaHora(v.salida)}</td>
              <td className="pr-4 tabular-nums">
                {formatearDuracion(v.salida - v.entrada)}
              </td>
              <td className="text-right">{formatearPesos(v.cobro)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
