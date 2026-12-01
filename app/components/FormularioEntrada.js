import { TIPOS_VEHICULO } from "../lib/constantes";
import {
  CLASES_BOTON_PRINCIPAL,
  CLASES_CAMPO,
  CLASES_ETIQUETA,
  CLASES_TARJETA,
} from "./estilos";

export default function FormularioEntrada({
  placa,
  setPlaca,
  tipoVehiculo,
  setTipoVehiculo,
  manzana,
  setManzana,
  bloque,
  setBloque,
  casa,
  setCasa,
  autorizadoPor,
  setAutorizadoPor,
  mensaje,
  registrarEntrada,
}) {
  return (
    <form onSubmit={registrarEntrada} className={`${CLASES_TARJETA} space-y-4`}>
      <h2 className="text-xl font-semibold">Registrar entrada</h2>

      <div>
        <label htmlFor="placa" className={CLASES_ETIQUETA}>
          Placa
        </label>
        <input
          id="placa"
          className={`${CLASES_CAMPO} uppercase tracking-widest text-xl`}
          value={placa}
          maxLength={7}
          onChange={(e) => setPlaca(e.target.value)}
          placeholder="ABC123"
          autoComplete="off"
          autoCapitalize="characters"
          required
        />
      </div>

      <fieldset>
        <legend className={CLASES_ETIQUETA}>Tipo de vehículo</legend>
        <div className="grid grid-cols-2 gap-2">
          {TIPOS_VEHICULO.map((tipo) => (
            <label
              key={tipo}
              className={`cursor-pointer rounded-md border px-3 py-3 text-center capitalize min-h-11 ${tipoVehiculo === tipo ? "bg-linea text-asfalto-900 border-linea font-semibold" : "border-asfalto-600"}`}
            >
              <input
                type="radio"
                name="tipo"
                className="sr-only"
                checked={tipoVehiculo === tipo}
                onChange={() => setTipoVehiculo(tipo)}
              />
              {tipo}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label htmlFor="manzana" className={CLASES_ETIQUETA}>
            Manzana
          </label>
          <input
            id="manzana"
            className={CLASES_CAMPO}
            value={manzana}
            onChange={(e) => setManzana(e.target.value)}
            placeholder="2"
            required
          />
        </div>
        <div>
          <label htmlFor="bloque" className={CLASES_ETIQUETA}>
            Bloque
          </label>
          <input
            id="bloque"
            className={CLASES_CAMPO}
            value={bloque}
            onChange={(e) => setBloque(e.target.value)}
            placeholder="3"
            required
          />
        </div>
        <div>
          <label htmlFor="casa" className={CLASES_ETIQUETA}>
            Casa
          </label>
          <input
            id="casa"
            className={CLASES_CAMPO}
            value={casa}
            onChange={(e) => setCasa(e.target.value)}
            placeholder="12"
            required
          />
        </div>
      </div>

      {tipoVehiculo === "visitante" && (
        <div>
          <label htmlFor="autorizado-por" className={CLASES_ETIQUETA}>
            Autorizado por
          </label>
          <input
            id="autorizado-por"
            className={CLASES_CAMPO}
            value={autorizadoPor}
            onChange={(e) => setAutorizadoPor(e.target.value)}
            placeholder="Nombre de quien autoriza"
            required
          />
        </div>
      )}

      <button className={CLASES_BOTON_PRINCIPAL}>Registrar entrada</button>

      {mensaje && (
        <p
          role="status"
          className={`text-sm ${mensaje.esError ? "text-lleno" : "text-libre"}`}
        >
          {mensaje.texto}
        </p>
      )}
    </form>
  );
}
