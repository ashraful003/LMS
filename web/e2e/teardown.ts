import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { removeWebTestRows } from "./accounts";

export default function teardown() {
  removeWebTestRows();
  execFileSync(process.execPath, ["scripts/cleanup-test-accounts.mjs"], { cwd: join(__dirname, "..", "..", "backend"), stdio: "inherit" });
}
