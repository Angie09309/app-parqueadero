"use client";

import { useState } from "react";
import { Residente } from "../dominio/Residente.js";
import { Visitante } from "../dominio/Visitante.js";
import { Recibo } from "../dominio/Recibo.js";
import { crearReglasDeCobro } from "../lib/cobro";
import { FORMATO_PLACA, MILISEGUNDOS_VISIBLE_AVISO } from "../lib/constantes";

export function useRegistroVehiculos({
  configuracion,
  vehiculosDentro,
  cupos,
  setDatos,
}) {
  const [placa, setPlaca] = useState("");
  const [tipoVehiculo, setTipoVehiculo] = useState("visitante");
  const [manzana, setManzana] = useState("");
  const [bloque, setBloque] = useState("");
  const [casa, setCasa] = useState("");
  const [autorizadoPor, setAutorizadoPor] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [reciboSalida, setReciboSalida] = useState(null);

  function mostrarAviso(texto, esError = false) {
    setMensaje({ texto, esError });
    window.setTimeout(() => setMensaje(null), MILISEGUNDOS_VISIBLE_AVISO);
  }

  function registrarEntrada(evento) {
    evento.preventDefault();
    const placaNormalizada = placa.trim().toUpperCase();

    if (!FORMATO_PLACA.test(placaNormalizada)) {
      return mostrarAviso(
        "Escribe una placa válida, por ejemplo ABC123 o ABC12D.",
        true,
      );
    }
    if (vehiculosDentro.some((v) => v.placa === placaNormalizada)) {
      return mostrarAviso(
        `El vehículo ${placaNormalizada} ya está dentro del conjunto.`,
        true,
      );
    }
    if (cupos.cuposLibres <= 0)
      return mostrarAviso("No hay cupos. El parqueadero está lleno.", true);

    if (tipoVehiculo === "visitante" && cupos.cuposLibresVisitantes <= 0) {
      return mostrarAviso(
        `Visitantes sin cupo: están ocupados los ${cupos.cupoVisitantes} cupos disponibles.`,
        true,
      );
    }
    if (tipoVehiculo === "residente" && cupos.cuposLibresResidentes <= 0) {
      return mostrarAviso("Residentes sin cupo para esta configuración.", true);
    }
    if (!manzana.trim() || !bloque.trim() || !casa.trim()) {
      return mostrarAviso("Manzana, bloque y casa son obligatorios.", true);
    }
    if (tipoVehiculo === "visitante" && !autorizadoPor.trim()) {
      return mostrarAviso("Indica la persona que autoriza al visitante.", true);
    }

    const datosBase = {
      id: crypto.randomUUID(),
      placa: placaNormalizada,
      manzana: manzana.trim(),
      bloque: bloque.trim(),
      casa: casa.trim(),
      entrada: Date.now(),
      salida: null,
    };

    const vehiculoNuevo =
      tipoVehiculo === "visitante"
        ? new Visitante({ ...datosBase, autorizadoPor: autorizadoPor.trim() })
        : new Residente(datosBase);

    setDatos((datos) => ({
      ...datos,
      vehiculos: [vehiculoNuevo.toJSON(), ...datos.vehiculos],
    }));

    setPlaca("");
    setManzana("");
    setBloque("");
    setCasa("");
    setAutorizadoPor("");
    mostrarAviso(`Entrada registrada: ${placaNormalizada}.`);
  }

  function registrarSalida(idVehiculo) {
    const vehiculoDatos = vehiculosDentro.find((v) => v.id === idVehiculo);
    if (!vehiculoDatos) return;

    const horaSalida = Date.now();
    const reglas = crearReglasDeCobro(configuracion);
    const vehiculo =
      vehiculoDatos.tipo === "visitante"
        ? new Visitante(vehiculoDatos)
        : new Residente(vehiculoDatos);

    vehiculo.salida = horaSalida;
    const cobro = vehiculo.calcularCargo(reglas, horaSalida);

    const vehiculoConSalida = {
      ...vehiculo.toJSON(),
      cobro,
    };

    setDatos((datos) => ({
      ...datos,
      vehiculos: datos.vehiculos.map((v) =>
        v.id === idVehiculo ? vehiculoConSalida : v,
      ),
    }));

    setReciboSalida(
      new Recibo({
        vehiculo: vehiculoConSalida,
        salida: horaSalida,
        cobro,
      }).toJSON(),
    );
  }

  return {
    formulario: {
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
    },
    registrarSalida,
    reciboSalida,
    cerrarRecibo: () => setReciboSalida(null),
  };
}
