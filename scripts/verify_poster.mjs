#!/usr/bin/env node

import { createRequire } from "node:module";
import path from "node:path";

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith("--")) throw new Error(`Unexpected argument: ${token}`);
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) args[key] = true;
    else { args[key] = next; i++; }
  }
  return args;
}

function resolveSharp(moduleRoot) {
  for (const root of [moduleRoot, process.cwd()].filter(Boolean)) {
    try {
      return createRequire(path.join(path.resolve(root), "package.json"))("sharp");
    } catch {}
  }
  try {
    return createRequire(import.meta.url)("sharp");
  } catch {
    throw new Error("Cannot resolve sharp. Run from a project that has sharp installed, or pass --module-root /path/to/node-project.");
  }
}

const args = parseArgs(process.argv);
if (!args.file) throw new Error("Missing required argument --file");
const sharp = resolveSharp(args["module-root"]);
const file = path.resolve(args.file);
const metadata = await sharp(file).metadata();
const checks = {
  format: metadata.format === "png",
  width: metadata.width === 6496,
  height: metadata.height === 9449,
  density: Math.round(metadata.density ?? 0) === 300,
};
const passed = Object.values(checks).every(Boolean);
console.log(JSON.stringify({
  file,
  passed,
  checks,
  actual: {
    format: metadata.format,
    width: metadata.width,
    height: metadata.height,
    density: metadata.density,
  },
}));
if (!passed) process.exitCode = 1;
