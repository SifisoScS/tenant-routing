import * as fs   from "fs";
import * as path from "path";

/**
 * Entry point for the core system.
 * Calls initialize() then orchestrate() to wire related repos.
 */
export function start(): void {
  console.log("🚀 Core system starting...");
  initialize();
  orchestrate();
}

/**
 * Bootstrap internal state and any required resources.
 * Extend this function to register plugins, load config, or open DB connections.
 */
export function initialize(): void {
  console.log("⚙️ Initializing modules...");
}

/**
 * Discover sibling repositories declared in system.json and emit connection stubs.
 * In production this would establish inter-service channels (gRPC, message bus, etc.).
 */
export function orchestrate(): void {
  console.log("🔗 Orchestrating system...");

  const systemPath = path.join(__dirname, "..", "system.json");

  if (!fs.existsSync(systemPath)) {
    console.log("⚠️ No system.json found — running standalone");
    return;
  }

  const system = JSON.parse(fs.readFileSync(systemPath, "utf-8"));

  (system.related as string[]).forEach((repo) => {
    console.log(`→ would connect to ${repo}`);
  });
}

start();
