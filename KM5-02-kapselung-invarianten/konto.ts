export class Konto {
  readonly iban: string;
  private kontostand: number;

  constructor(iban: string, startBetrag: number) {
    if (startBetrag < 0) {
      throw new Error("Startbetrag darf nicht negativ sein.");
    }

    if (iban === "") {
      throw new Error("IBAN darf nicht leer sein.");
    }

    this.iban = iban;
    this.kontostand = startBetrag;
  }

  einzahlen(betrag: number): void {
    if (betrag <= 0) {
      throw new Error("Einzahlungsbetrag muss größer als 0 sein.");
    }

    this.kontostand += betrag;
  }

  get kontostandWert(): number {
    return this.kontostand;
  }

  equals(other: Konto): boolean {
    return this.iban === other.iban;
  }

  ueberweisen(auf: Konto, betrag: number): void {
    if (betrag <= 0) {
      throw new Error("Überweisungsbetrag muss größer als 0 sein.");
    }

    if (betrag > this.kontostand) {
      throw new Error("Nicht genügend Guthaben.");
    }

    this.kontostand -= betrag;
    auf.kontostand += betrag;
  }
}
