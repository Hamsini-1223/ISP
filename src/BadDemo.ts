import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// BAD - Violates ISP
interface BadWorker {
  code(): void;
  design(): void;
  manage(): void;
}

class BadDeveloper implements BadWorker {
  constructor(public name: string) {}

  code(): void {
    console.log(`${this.name}: Writing code`);
  }

  design(): void {
    throw new Error(`${this.name} is a developer and cannot design!`);
  }

  manage(): void {
    throw new Error(`${this.name} is a developer and cannot manage!`);
  }
}

class BadDesigner implements BadWorker {
  constructor(public name: string) {}

  code(): void {
    throw new Error(`${this.name} is a designer and cannot code!`);
  }

  design(): void {
    console.log(`${this.name}: Creating designs`);
  }

  manage(): void {
    throw new Error(`${this.name} is a designer and cannot manage!`);
  }
}

async function askQuestion(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function badDemo(): Promise<void> {
  console.log("=".repeat(60));
  console.log("BAD EXAMPLE - ISP VIOLATION");
  console.log("=".repeat(60));
  console.log("\nThis shows what happens when you violate ISP...");

  const badDev = new BadDeveloper("Alice");
  const badDesigner = new BadDesigner("Bob");

  console.log("\n--- Workers (Both forced to implement ALL methods) ---");
  console.log("1. Alice (Developer)");
  console.log("2. Bob (Designer)");

  const workerChoice = await askQuestion("\nChoose worker (1-2): ");
  const worker = workerChoice === "1" ? badDev : badDesigner;

  console.log("\n--- All workers must have these methods ---");
  console.log("1. code()");
  console.log("2. design()");
  console.log("3. manage()");

  const taskChoice = await askQuestion("\nChoose task (1-3): ");

  console.log("\n" + "=".repeat(40));

  try {
    switch (taskChoice) {
      case "1":
        worker.code();
        console.log("✅ Task completed");
        break;
      case "2":
        worker.design();
        console.log("✅ Task completed");
        break;
      case "3":
        worker.manage();
        console.log("✅ Task completed");
        break;
    }
  } catch (error) {
    console.log(`❌ ERROR: ${(error as Error).message}`);
    console.log("\n🚨 ISP VIOLATION PROBLEMS:");
    console.log("- Forced to implement methods that throw errors");
    console.log("- Confusing - why does worker have this method?");
    console.log("- Runtime errors instead of compile-time safety");
  }

  console.log("\n💡 With ISP, this error would be caught at compile time!");
  console.log("=".repeat(40));

  rl.close();
}

badDemo().catch(console.error);
