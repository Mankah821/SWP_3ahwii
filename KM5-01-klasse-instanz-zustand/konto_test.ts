import { assertEquals } from "@std/assert";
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