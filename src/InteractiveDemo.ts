import * as readline from "readline";
import { Developer } from "./workers/Developer";
import { UxDesigner } from "./workers/Designer";
import { TeamLead } from "./workers/TeamLead";
import { FullStack } from "./workers/FullStack";
import { Project } from "./Project";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const workers = {
  "1": new Developer("Alice"),
  "2": new UxDesigner("Bob"),
  "3": new TeamLead("Carol"),
  "4": new FullStack("Dave"),
};

function displayWorkers(): void {
  console.log("\n=== Available Workers ===");
  console.log("1. Alice (Developer) - Can: Code");
  console.log("2. Bob (UX Designer) - Can: Design");
  console.log("3. Carol (Team Lead) - Can: Code, Manage");
  console.log("4. Dave (Full Stack) - Can: Code, Design");
}

function displayTasks(): void {
  console.log("\n=== Available Tasks ===");
  console.log("1. Coding Task");
  console.log("2. Design Task");
  console.log("3. Management Task");
}

function askQuestion(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

function getWorkerCapabilities(worker: any): string[] {
  const capabilities = [];
  if (Project.canCode(worker)) capabilities.push("Code");
  if (Project.canDesign(worker)) capabilities.push("Design");
  if (Project.canManage(worker)) capabilities.push("Manage");
  return capabilities;
}

async function assignTask(): Promise<void> {
  displayWorkers();

  const workerChoice = await askQuestion("\nChoose a worker (1-4): ");
  const worker = workers[workerChoice as keyof typeof workers];

  if (!worker) {
    console.log("Invalid worker choice!");
    return;
  }

  console.log(`\nSelected: ${worker.name}`);
  console.log(`Capabilities: ${getWorkerCapabilities(worker).join(", ")}`);

  displayTasks();

  const taskChoice = await askQuestion("\nChoose a task (1-3): ");

  console.log("\n" + "=".repeat(50));

  switch (taskChoice) {
    case "1":
      if (Project.canCode(worker)) {
        Project.assignCoding(worker);
      } else {
        console.log(`\n❌ ${worker.name} cannot code!`);
        console.log(
          "ISP Benefit: We know at compile time what each worker can do.\n"
        );
      }
      break;

    case "2":
      if (Project.canDesign(worker)) {
        Project.assignDesign(worker);
      } else {
        console.log(`\n❌ ${worker.name} cannot design!`);
        console.log("ISP Benefit: No forced unused methods.\n");
      }
      break;

    case "3":
      if (Project.canManage(worker)) {
        Project.assignManagement(worker);
      } else {
        console.log(`\n❌ ${worker.name} cannot manage!`);
        console.log("ISP Benefit: Each worker implements only what they do.\n");
      }
      break;

    default:
      console.log("Invalid task choice!");
  }

  console.log("=".repeat(50));
}

async function showISPExplanation(): void {
  console.log("\n" + "=".repeat(60));
  console.log("INTERFACE SEGREGATION PRINCIPLE (ISP) EXPLANATION");
  console.log("=".repeat(60));
  console.log(
    "\nISP Rule: 'Don't force classes to implement methods they don't use.'"
  );

  console.log("\n✅ What we did RIGHT:");
  console.log("- Developer implements only Coder interface");
  console.log("- Designer implements only Designer interface");
  console.log("- TeamLead implements Coder + Manager interfaces");
  console.log("- FullStack implements Coder + Designer interfaces");

  console.log("\n❌ What would be WRONG:");
  console.log("- Forcing Developer to implement design() method");
  console.log("- Forcing Designer to implement code() method");
  console.log("- Having one big Worker interface with all methods");

  console.log("\n🎯 Benefits you just saw:");
  console.log("- Clear capabilities for each worker");
  console.log("- No dummy/error methods");
  console.log("- Type safety prevents wrong assignments");
  console.log("- Easy to add new worker types");
}

async function main(): void {
  console.log("=".repeat(60));
  console.log("INTERACTIVE ISP DEMONSTRATION");
  console.log("=".repeat(60));
  console.log("\nYou'll assign tasks to workers and see ISP in action!");

  while (true) {
    console.log("\n--- Main Menu ---");
    console.log("1. Assign a task to a worker");
    console.log("2. Explain ISP");
    console.log("3. Exit");

    const choice = await askQuestion("\nChoose an option (1-3): ");

    switch (choice) {
      case "1":
        await assignTask();
        break;

      case "2":
        await showISPExplanation();
        break;

      case "3":
        console.log("\nThanks for learning about ISP!");
        rl.close();
        return;

      default:
        console.log("Invalid choice! Please enter 1, 2, or 3.");
    }
  }
}

main().catch(console.error);
