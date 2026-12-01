import { CLASES_TARJETA } from "./estilos";

const COLOR_POR_ESTADO = { libre: "text-libre", casi: "text-aviso", lleno: "text-lleno" };
const TEXTO_POR_ESTADO = { libre: "Hay cupo para residentes", casi: "Quedan pocos cupos", lleno: "Parqueadero lleno" };

export default function TableroCupos({ cupos, vehiculosDentro, temporadaAlta }) {
  const colorEstado = COLOR_POR_ESTADO[cupos.estadoOcupacion];
  const vehiculosPorCasilla = vehiculosDentro.slice().reverse();
  const casillas = Array.from({ length: cupos.totalCupos }, (_, posicion) => posicion);

  return (
    <section aria-live="polite" className={`${CLASES_TARJETA} sm:p-7 mb-6`}>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4 justify-between">
        <div>
          <div className="flex items-baseline gap-3">
            <span className={`font-display text-7xl sm:text-8xl lg:text-9xl leading-none ${colorEstado}`}>{cupos.cuposLibres}</span>
            <span className="text-lg sm:text-xl text-asfalto-200">cupos libres<br /><span className="text-sm text-asfalto-400">de {cupos.totalCupos}</span></span>
          </div>
          <p className={`mt-2 text-base sm:text-lg font-semibold ${colorEstado}`}>
            {TEXTO_POR_ESTADO[cupos.estadoOcupacion]}{temporadaAlta ? " · Temporada alta" : ""}
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-3 sm:gap-4 text-center w-full sm:w-auto sm:min-w-[16rem]">
          <div><dt className="text-xs text-asfalto-400">Residentes dentro</dt><dd className="text-2xl sm:text-3xl font-bold">{cupos.residentesDentro}</dd></div>
          <div><dt className="text-xs text-asfalto-400">Visitantes dentro</dt><dd className="text-2xl sm:text-3xl font-bold">{cupos.visitantesDentro}</dd></div>
          <div><dt className="text-xs text-asfalto-400">Cupo visitantes</dt><dd className="text-2xl sm:text-3xl font-bold">{cupos.cuposLibresVisitantes}</dd></div>
        </dl>
      </div>
      <div className="mt-5 flex flex-wrap gap-1.5" role="img" aria-label={`${vehiculosDentro.length} de ${cupos.totalCupos} espacios ocupados`}>
        {casillas.map((posicion) => {
          const vehiculo = vehiculosPorCasilla[posicion];
          const colores = !vehiculo ? "border-asfalto-600" : vehiculo.tipo === "visitante" ? "bg-linea border-linea" : "bg-asfalto-200 border-asfalto-200";
          return <span key={posicion} className={`h-6 w-3.5 sm:h-8 sm:w-4 lg:h-9 lg:w-5 rounded-sm border-2 ${colores}`} />;
        })}
      </div>
      <p className="mt-2 text-xs text-asfalto-400">Amarillo: visitante · Blanco: residente · Vacío: libre</p>
    </section>
  );
}
