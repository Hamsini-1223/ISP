import { Coder, Designer, Manager } from "./interfaces/Worker";

export class Project {
  static assignCoding(worker: Coder): void {
    console.log("\n--- Assigning Coding Task ---");
    worker.code();
    console.log("Task completed successfully!\n");
  }

  static assignDesign(worker: Designer): void {
    console.log("\n--- Assigning Design Task ---");
    worker.design();
    console.log("Task completed successfully!\n");
  }

  static assignManagement(worker: Manager): void {
    console.log("\n--- Assigning Management Task ---");
    worker.manage();
    console.log("Task completed successfully!\n");
  }

  static canCode(worker: any): boolean {
    return "code" in worker;
  }

  static canDesign(worker: any): boolean {
    return "design" in worker;
  }

  static canManage(worker: any): boolean {
    return "manage" in worker;
  }
}
