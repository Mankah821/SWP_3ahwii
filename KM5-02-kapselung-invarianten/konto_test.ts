import { assertEquals, assertThrows } from "@std/assert";
import { Konto } from "./konto.ts";

Deno.test("gleiche IBAN ergibt equals true", () => {
  const a = new Konto("AT1", 500);
  const b = new Konto("AT1", 900);

  assertEquals(a.equals(b), true);
});

Deno.test("verschiedene IBAN ergibt equals false", () => {
  const a = new Konto("AT1", 500);
  const b = new Konto("AT2", 500);

  assertEquals(a.equals(b), false);
});

Deno.test("zwei neue Konten sind nicht dasselbe Objekt", () => {
  const a = new Konto("AT1", 500);
  const b = new Konto("AT1", 500);

  assertEquals(a === b, false);
});

Deno.test("negativer Startbetrag wirft Fehler", () => {
  assertThrows(() => {
    new Konto("AT1", -5);
  });
});

Deno.test("leere IBAN wirft Fehler", () => {
  assertThrows(() => {
    new Konto("", 100);
  });
});

Deno.test("gültige Einzahlung erhöht den Kontostand", () => {
  const k = new Konto("AT1", 100);

  k.einzahlen(50);

  assertEquals(k.kontostandWert, 150);
});

Deno.test("gültige Überweisung verändert beide Konten korrekt", () => {
  const a = new Konto("AT1", 200);
  const b = new Konto("AT2", 100);

  a.ueberweisen(b, 50);

  assertEquals(a.kontostandWert, 150);
  assertEquals(b.kontostandWert, 150);
});

Deno.test("ungültige Überweisung verändert kein Konto", () => {
  const a = new Konto("AT1", 100);
  const b = new Konto("AT2", 50);

  assertThrows(() => {
    a.ueberweisen(b, 150);
  });

  assertEquals(a.kontostandWert, 100);
  assertEquals(b.kontostandWert, 50);
});