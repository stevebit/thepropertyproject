import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const standalone = join(root, ".next", "standalone");

if (!existsSync(join(standalone, "server.js"))) {
  console.error("Run npm run build first.");
  process.exit(1);
}

const port = process.env.PORT || "3000";
const child = spawn(process.execPath, ["azure-start.cjs"], {
  cwd: standalone,
  stdio: "inherit",
  env: { ...process.env, PORT: port },
});

child.on("exit", (code) => {
  process.exit(code ?? 1);
});
