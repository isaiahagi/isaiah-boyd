// On Windows, Next's static export writes a page's preload data into a folder
//   out/showcase/__next.showcase/__PAGE__.txt
// while the browser asks for
//   out/showcase/__next.showcase.__PAGE__.txt
// Linux builds already get this right, so there this does nothing.
import { existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

function flatten(folder, prefix, target) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const from = join(folder, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(from, name, target);
    else renameSync(from, join(target, name));
  }
}

function walk(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const path = join(folder, entry.name);
    if (entry.name.startsWith("__next.")) {
      flatten(path, entry.name, folder);
      rmSync(path, { recursive: true });
    } else {
      walk(path);
    }
  }
}

if (existsSync("out")) walk("out");
