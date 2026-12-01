// Sesión B1·1 · v0.1 (parte 1): leer los kg y crear un movimiento válido.
// Copia este archivo a test/ sin cambiarlo y corre: npm test
import { describe, it, expect } from "vitest";
import { leerKg, crearMovimiento } from "../src/movimiento.js";

describe("leerKg", () => {
  it("acepta un número positivo", () => {
    expect(leerKg(12.5)).toBe(12.5);
  });
  it("convierte texto numérico a número", () => {
    expect(leerKg("12.5")).toBe(12.5);
    expect(typeof leerKg("7")).toBe("number");
  });
  it("acepta espacios alrededor del número", () => {
    expect(leerKg(" 40 ")).toBe(40);
  });
  it("rechaza cero y negativos", () => {
    expect(leerKg(0)).toBeNull();
    expect(leerKg("0")).toBeNull();
    expect(leerKg(-3)).toBeNull();
    expect(leerKg("-3")).toBeNull();
  });
  it("rechaza texto vacío o solo con espacios", () => {
    expect(leerKg("")).toBeNull();
    expect(leerKg("   ")).toBeNull();
  });
  it("rechaza texto que no es un número", () => {
    expect(leerKg("abc")).toBeNull();
    expect(leerKg("12 kg")).toBeNull();
    expect(leerKg("12,5")).toBeNull();
  });
  it("rechaza null y undefined", () => {
    expect(leerKg(null)).toBeNull();
    expect(leerKg(undefined)).toBeNull();
  });
  it("rechaza tipos que no son número ni texto", () => {
    expect(leerKg(true)).toBeNull();
    expect(leerKg([5])).toBeNull();
  });
  it("rechaza NaN e Infinity", () => {
    expect(leerKg(NaN)).toBeNull();
    expect(leerKg(Infinity)).toBeNull();
  });
});

describe("crearMovimiento", () => {
  it("normaliza un movimiento válido y pone la bodega por defecto", () => {
    expect(crearMovimiento({ lote: "L-01", tipo: "entrada", kg: "12.5" })).toStrictEqual({
      lote: "L-01",
      tipo: "entrada",
      kg: 12.5,
      bodega: "PRINCIPAL",
    });
  });
  it("conserva la bodega que llega", () => {
    expect(crearMovimiento({ lote: "L-02", tipo: "salida", kg: 30, bodega: "B-2" })).toStrictEqual({
      lote: "L-02",
      tipo: "salida",
      kg: 30,
      bodega: "B-2",
    });
  });
  it("usa la bodega por defecto cuando la bodega es null", () => {
    expect(crearMovimiento({ lote: "L-03", tipo: "entrada", kg: 5, bodega: null }).bodega).toBe("PRINCIPAL");
  });
  it("rechaza una bodega vacía (no es lo mismo que no mandarla)", () => {
    expect(crearMovimiento({ lote: "L-04", tipo: "entrada", kg: 5, bodega: "" })).toBeNull();
    expect(crearMovimiento({ lote: "L-04", tipo: "entrada", kg: 5, bodega: "  " })).toBeNull();
  });
  it("rechaza una bodega que no es texto", () => {
    expect(crearMovimiento({ lote: "L-05", tipo: "entrada", kg: 5, bodega: 2 })).toBeNull();
  });
  it("solo acepta los tipos entrada y salida, escritos exactamente así", () => {
    expect(crearMovimiento({ lote: "L-06", tipo: "Entrada", kg: 5 })).toBeNull();
    expect(crearMovimiento({ lote: "L-06", tipo: "ajuste", kg: 5 })).toBeNull();
    expect(crearMovimiento({ lote: "L-06", kg: 5 })).toBeNull();
  });
  it("rechaza un lote vacío o que no es texto", () => {
    expect(crearMovimiento({ lote: "", tipo: "entrada", kg: 5 })).toBeNull();
    expect(crearMovimiento({ lote: "   ", tipo: "entrada", kg: 5 })).toBeNull();
    expect(crearMovimiento({ lote: 15, tipo: "entrada", kg: 5 })).toBeNull();
    expect(crearMovimiento({ tipo: "entrada", kg: 5 })).toBeNull();
  });
  it("rechaza kg inválidos", () => {
    expect(crearMovimiento({ lote: "L-07", tipo: "entrada", kg: "0" })).toBeNull();
    expect(crearMovimiento({ lote: "L-07", tipo: "entrada", kg: "" })).toBeNull();
    expect(crearMovimiento({ lote: "L-07", tipo: "salida", kg: "diez" })).toBeNull();
  });
});