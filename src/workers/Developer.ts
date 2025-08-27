import { Coder } from "../interfaces/Worker";

export class Developer implements Coder {
  constructor(public name: string) {}

  code(): void {
    console.log(`${this.name} (Developer): Writing clean code...`);
  }
}
