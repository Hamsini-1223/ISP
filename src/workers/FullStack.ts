import { Coder, Designer } from "../interfaces/Worker";

export class FullStack implements Coder, Designer {
  constructor(public name: string) {}

  code(): void {
    console.log(`${this.name} (Full Stack): Building backend APIs...`);
  }

  design(): void {
    console.log(`${this.name} (Full Stack): Designing user interface...`);
  }
}
