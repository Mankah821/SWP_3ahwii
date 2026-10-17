export interface Versendbar {
  readonly id: string;
  versende(an: string): void;
}

export interface Comparable<T> {
  compareTo(other: T): number;
}

export class Email implements Versendbar {
  readonly id: string;

  constructor(id: string) {
    this.id = id;
  }

  versende(an: string): void {
    console.log(`E-Mail wird digital an ${an} versendet.`);
  }
}

export class Paket implements Versendbar, Comparable<Paket>  {
  readonly id: string;
  gewicht: number;

  constructor(id: string, gewicht: number) {
    this.id = id;
    this.gewicht = gewicht;
  }

  versende(an: string): void {
    console.log(`Paket wird verpackt und an ${an} versendet.`);
  }

  compareTo(other: Paket): number {
    return this.gewicht - other.gewicht;
  }
}

export function sendeEtwas(item: Versendbar, an: string): void {
  item.versende(an);
}

export function groesstes<T extends Comparable<T>>(a: T, b: T): T {
  if (a.compareTo(b) >= 0) {
    return a;
  }
  return b;
}