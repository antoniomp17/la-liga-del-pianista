import { describe, it, expect } from "vitest";
import { getCurrentCalendarWeek } from "@/lib/contestData";

describe("getCurrentCalendarWeek", () => {
  it("devuelve semana 1 antes del inicio del concurso", () => {
    expect(getCurrentCalendarWeek(new Date(2026, 10, 10))).toBe(1);
  });

  it("devuelve semana 1 durante la primera semana", () => {
    expect(getCurrentCalendarWeek(new Date(2026, 10, 18))).toBe(1);
  });

  it("devuelve semana 2 durante la segunda semana y su domingo previo a la semana 3", () => {
    expect(getCurrentCalendarWeek(new Date(2026, 10, 25))).toBe(2);
    expect(getCurrentCalendarWeek(new Date(2026, 10, 29))).toBe(2);
  });

  it("cambia a semana 3 al comenzar el 30 de noviembre", () => {
    expect(getCurrentCalendarWeek(new Date(2026, 10, 30))).toBe(3);
  });

  it("maneja el salto de año entre diciembre y enero", () => {
    expect(getCurrentCalendarWeek(new Date(2026, 11, 25))).toBe(5);
    expect(getCurrentCalendarWeek(new Date(2027, 0, 11))).toBe(6);
  });

  it("devuelve la última semana (27) al llegar o pasar junio", () => {
    expect(getCurrentCalendarWeek(new Date(2027, 5, 18))).toBe(27);
    expect(getCurrentCalendarWeek(new Date(2027, 6, 1))).toBe(27);
  });
});
