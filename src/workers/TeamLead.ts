import { Coder, Manager } from "../interfaces/Worker";

export class TeamLead implements Coder, Manager {
  constructor(public name: string) {}

  code(): void {
    console.log(`${this.name} (Team Lead): Reviewing and writing code...`);
  }

  manage(): void {
    console.log(
      `${this.name} (Team Lead): Planning sprint and managing team...`
    );
  }
}
