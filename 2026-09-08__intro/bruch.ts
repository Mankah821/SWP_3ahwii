export class Bruch {
  private zähler: number;
  private nenner: number;

  constructor(zähler: number, nenner: number) {
    if (nenner === 0) {
      throw new Error("Nenner darf nicht 0 sein");
    }

    this.zähler = zähler;
    this.nenner = nenner;

    const teiler = this.ggt(this.zähler, this.nenner);
    this.zähler /= teiler;
    this.nenner /= teiler;
  }

  addiere(other: Bruch): Bruch {
    return new Bruch(
      this.zähler * other.nenner + other.zähler * this.nenner,
      this.nenner * other.nenner,
    );
  }

  toString(): string {
    
  const rest = this.zähler % this.nenner;
  const ganz = (this.zähler - rest) / this.nenner;

  if (rest === 0) {
    return `${ganz}`;
  }

  if (ganz !== 0) {
    return `${ganz} ${rest}/${this.nenner}`;
  }

  return `${this.zähler}/${this.nenner}`;
}


  ggt(a: number, b: number): number {
    while (b !== 0) {
      const rest = a % b;
      a = b;
      b = rest;
    }
    return a;
  }
}
