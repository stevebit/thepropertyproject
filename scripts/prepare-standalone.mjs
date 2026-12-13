import { cpSync, copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const standalone = join(root, ".next", "standalone");

if (!existsSync(join(standalone, "server.js"))) {
  console.error("Missing .next/standalone/server.js. Run next build with output: 'standalone'.");
  process.exit(1);
}

cpSync(join(root, "public"), join(standalone, "public"), {
  recursive: true,
  force: true,
});
mkdirSync(join(standalone, ".next"), { recursive: true });
cpSync(join(root, ".next", "static"), join(standalone, ".next", "static"), {
  recursive: true,
  force: true,
});
copyFileSync(
  join(root, "scripts", "azure-start.cjs"),
  join(standalone, "azure-start.cjs"),
);

const packagePath = join(standalone, "package.json");
if (existsSync(packagePath)) {
  const pkg = JSON.parse(readFileSync(packagePath, "utf8"));
  pkg.scripts = { start: "node azure-start.cjs" };
  writeFileSync(packagePath, JSON.stringify(pkg, null, 2) + "\n");
}

console.log("Standalone package ready.");
