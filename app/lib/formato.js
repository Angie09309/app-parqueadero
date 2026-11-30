export function formatearPesos(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(valor);
}

export function formatearDuracion(milisegundos) {
  const segundosTotales = Math.max(0, Math.floor(milisegundos / 1000));
  const horas = String(Math.floor(segundosTotales / 3600)).padStart(2, "0");
  const minutos = String(Math.floor((segundosTotales % 3600) / 60)).padStart(2, "0");
  const segundos = String(segundosTotales % 60).padStart(2, "0");
  return `${horas}:${minutos}:${segundos}`;
}

export function formatearFechaHora(marcaDeTiempo) {
  return new Date(marcaDeTiempo).toLocaleString("es-CO", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
