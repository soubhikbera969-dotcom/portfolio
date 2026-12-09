// Builds a deployable static site into ./out (index.html + assets) and zips it.
// Route Handlers can't be exported, so app/api is parked as a private `_api`
// segment (underscore folders are excluded from routing) for the build only.
import { spawnSync } from "node:child_process";
import { existsSync, renameSync, rmSync, statSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const apiDir = path.join(root, "app", "api");
const parkedDir = path.join(root, "app", "_api");
const outDir = path.join(root, "out");
const zipPath = path.join(root, "portfolio-static.zip");

if (existsSync(parkedDir)) {
  console.error("app/_api already exists — restore it first.");
  process.exit(1);
}

rmSync(outDir, { recursive: true, force: true });
rmSync(zipPath, { force: true });

if (existsSync(apiDir)) renameSync(apiDir, parkedDir);

try {
  const build = spawnSync("npm", ["run", "build"], {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, STATIC_EXPORT: "1" },
  });
  if (build.status !== 0) process.exit(build.status ?? 1);
} finally {
  if (existsSync(parkedDir)) renameSync(parkedDir, apiDir);
}

if (!existsSync(path.join(outDir, "index.html"))) {
  console.error("Export finished but out/index.html is missing.");
  process.exit(1);
}

const zip = spawnSync(
  "powershell",
  [
    "-NoProfile",
    "-Command",
    `Compress-Archive -Path '${outDir.replace(/'/g, "''")}\\*' -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force`,
  ],
  { stdio: "inherit" },
);
if (zip.status !== 0) process.exit(zip.status ?? 1);

const size = (p) => `${(statSync(p).size / 1024 / 1024).toFixed(2)} MB`;
console.log(`\nStatic site: out/  (index.html present)`);
console.log(`Zip: ${zipPath} (${size(zipPath)})`);
