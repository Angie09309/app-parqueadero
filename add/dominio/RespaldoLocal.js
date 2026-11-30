export class RespaldoLocal {
  static VERSION = 3;

  constructor(clave) {
    this.clave = clave;
  }

  exportar(datos) {
    return JSON.stringify({
      version: RespaldoLocal.VERSION,
      exportadoEn: new Date().toISOString(),
      datos,
    }, null, 2);
  }

  descargar(datos, nombre = "respaldo-parqueadero.json") {
    if (typeof window === "undefined") return;
    const contenido = this.exportar(datos);
    const blob = new Blob([contenido], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombre;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    URL.revokeObjectURL(url);
  }

  leerArchivo(archivo) {
    return archivo.text().then((texto) => {
      let respaldo;
      try {
        respaldo = JSON.parse(texto);
      } catch {
        throw new Error("El archivo no es un JSON válido.");
      }
      if (!respaldo?.datos?.vehiculos || !respaldo?.datos?.configuracion) {
        throw new Error("El archivo no contiene un respaldo válido del parqueadero.");
      }
      return respaldo.datos;
    });
  }

  guardar(datos) {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(this.clave, JSON.stringify(datos));
  }
}
