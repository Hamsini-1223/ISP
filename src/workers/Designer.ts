import { Designer } from "../interfaces/Worker";

export class UxDesigner implements Designer {
  constructor(public name: string) {}

  design(): void {
    console.log(`${this.name} (Designer): Creating beautiful UI mockups...`);
  }
}
