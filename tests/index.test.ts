/**
 * Core system — smoke tests.
 * Run with: npx ts-node -e "require('./tests/index.test')"
 * Or wire to a test runner (jest, vitest) for CI.
 */

import { initialize, orchestrate } from "../src/index";

let passed = 0;
let failed = 0;

function assert(label: string, condition: boolean): void {
  if (condition) {
    console.log(`  ✅ ${label}`);
    passed++;
  } else {
    console.error(`  ❌ ${label}`);
    failed++;
  }
}

// ── Tests ──────────────────────────────────────────────────────────────────────

assert("initialize is a function", typeof initialize === "function");
assert("orchestrate is a function", typeof orchestrate === "function");
assert("initialize runs without throwing", (() => {
  try { initialize(); return true; } catch { return false; }
})());
assert("orchestrate runs without throwing (no system.json)", (() => {
  try { orchestrate(); return true; } catch { return false; }
})());

// ── Summary ───────────────────────────────────────────────────────────────────

console.log(`\n${passed}/${passed + failed} assertions passed`);
if (failed > 0) process.exit(1);
