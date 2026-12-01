export function leerKg(valor) {
    // 1. Mirar qué llega
    if (typeof valor !== "number" && typeof valor !== "string") return null;
  
    // 2. Rechazar el texto vacío antes de convertir
    if (typeof valor === "string" && valor.trim() === "") return null;
  
    // 3. Convertir de forma explícita
    const precio = Number(valor);
  
    // 4. Validar el resultado
    if (!Number.isFinite(precio) || precio <= 0) return null;
  
    // 5. Devolver un solo tipo
    return precio;
  }

export function crearMovimiento({ lote, tipo, kg, bodega }) {
  if (bodega == null) bodega = "PRINCIPAL";
    if (typeof bodega !== "string" || bodega.trim() === "") return null;
    if (typeof lote !== "string" || lote.trim() === "") return null;
    if (tipo !== "entrada" && tipo !== "salida") return null;
  const kgNormalizado = leerKg(kg);
  if (kgNormalizado == null) return null;

  return { lote, tipo, kg: kgNormalizado, bodega };
}