"use client";

import { useState } from "react";
import FormularioEntrada from "./components/FormularioEntrada";
import ListadoVehiculos from "./components/ListadoVehiculos";
import PanelConfiguracion from "./components/PanelConfiguracion";
import ReciboSalida from "./components/ReciboSalida";
import TableroCupos from "./components/TableroCupos";
import NavegacionInferior from "./components/NavegacionInferior";
import { useAlmacenParqueadero } from "./hooks/useAlmacenParqueadero";
import { useConfiguracion } from "./hooks/useConfiguracion";
import { useRegistroVehiculos } from "./hooks/useRegistroVehiculos";
import { NOMBRE_CONJUNTO } from "./lib/constantes";
import { calcularCupos } from "./lib/cupos";

export default function PaginaParqueadero() {
  const { datos, setDatos, horaActual } = useAlmacenParqueadero();
  const { configuracion, vehiculos } = datos;
  const [pestañaListado, setPestañaListado] = useState("dentro");

  const vehiculosDentro = vehiculos.filter((v) => !v.salida);
  const historialSalidas = vehiculos
    .filter((v) => v.salida)
    .sort((a, b) => b.salida - a.salida);
  const cupos = calcularCupos(configuracion, vehiculosDentro);

  const registro = useRegistroVehiculos({
    configuracion,
    vehiculosDentro,
    cupos,
    setDatos,
  });
  const ajustes = useConfiguracion(setDatos, configuracion);

  return (
    <main className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8 py-5 sm:py-8 pb-24 desktop:pb-8 monitor:py-12">
      <header id="inicio" className="mb-5 sm:mb-6 scroll-mt-4">
        <p className="text-asfalto-400 text-sm">{NOMBRE_CONJUNTO} · Portería</p>
        <h1 className="font-display text-4xl sm:text-5xl tracking-wide mt-1">
          Parqueadero
        </h1>
      </header>

      <section id="cupos" className="scroll-mt-4">
        <TableroCupos
          cupos={cupos}
          vehiculosDentro={vehiculosDentro}
          temporadaAlta={configuracion.temporadaAlta}
        />
      </section>

      <div className="grid gap-6 desktop:grid-cols-[22rem_1fr] items-start">
        <div className="space-y-6">
          <section id="entrada" className="scroll-mt-4">
            <FormularioEntrada {...registro.formulario} />
          </section>

          <section id="ajustes" className="scroll-mt-4">
            <PanelConfiguracion
              configuracion={configuracion}
              datos={datos}
              {...ajustes}
            />
          </section>
        </div>

        <section id="vehiculos" className="scroll-mt-4">
          <ListadoVehiculos
            vehiculosDentro={vehiculosDentro}
            historialSalidas={historialSalidas}
            configuracion={configuracion}
            horaActual={horaActual}
            registrarSalida={registro.registrarSalida}
            pestañaActiva={pestañaListado}
            onCambiarPestaña={setPestañaListado}
          />
        </section>
      </div>

      <ReciboSalida
        recibo={registro.reciboSalida}
        cobroActivado={configuracion.cobroActivado}
        cerrarRecibo={registro.cerrarRecibo}
      />

      <NavegacionInferior onCambiarPestaña={setPestañaListado} />
    </main>
  );
}
