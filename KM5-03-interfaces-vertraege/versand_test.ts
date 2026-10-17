import { Email, Paket, sendeEtwas, groesstes } from "./versand.ts";

Deno.test("Email und Paket erfüllen den Vertrag Versendbar", () => {
  const email = new Email("E1");
  const paket = new Paket("P1", 2);

  sendeEtwas(email, "max@example.com");
  sendeEtwas(paket, "Max Mustermann");
});

Deno.test("passende Struktur ohne implements wird akzeptiert", () => {
  const objekt = {
    id: "X1",
    versende(an: string): void {
      console.log(`Objekt wird an ${an} versendet.`);
    },
  };

  sendeEtwas(objekt, "Testadresse");
});

Deno.test("groesstes gibt das schwerere Paket zurück", () => {
  const paketA = new Paket("P1", 5);
  const paketB = new Paket("P2", 3);

  const ergebnis = groesstes(paketA, paketB);

  if (ergebnis !== paketA) {
    throw new Error("Das schwerere Paket wurde nicht zurückgegeben.");
  }
});