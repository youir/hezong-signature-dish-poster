#!/usr/bin/env node

import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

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
  const roots = [moduleRoot, process.cwd()].filter(Boolean);
  for (const root of roots) {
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

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function numeric(value, fallback, name) {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) throw new Error(`${name} must be numeric.`);
  return parsed;
}

const args = parseArgs(process.argv);
for (const required of ["input", "dish-name", "dish-copy", "output"]) {
  if (!args[required]) throw new Error(`Missing required argument --${required}`);
}

const sharp = resolveSharp(args["module-root"]);
const W = 1624;
const H = 2362;
const OUT_W = 6496;
const OUT_H = 9449;
const dishName = String(args["dish-name"]);
const dishCopy = String(args["dish-copy"]);
const titleChars = [...dishName];
const requestedMode = args["title-mode"] ?? "auto";
if (!new Set(["auto", "single", "double"]).has(requestedMode)) {
  throw new Error("--title-mode must be auto, single, or double.");
}

const titleMode = requestedMode === "auto"
  ? (titleChars.length <= 7 ? "single" : "double")
  : requestedMode;
const compactLongTitle = titleMode === "single" && titleChars.length >= 7;
const autoTitleSize = compactLongTitle ? 120 : (titleMode === "double" ? 150 : (titleChars.length >= 6 ? 165 : 180));
const titleSize = numeric(args["title-size"], autoTitleSize, "--title-size");
const bodyStartRatio = numeric(args["body-start-ratio"], compactLongTitle ? 0.30 : 0.32, "--body-start-ratio");
const bodyStep = numeric(args["body-step"], compactLongTitle ? 48 : 71, "--body-step");
const fit = args.fit ?? "contain";
const position = args.position ?? "right";
if (!new Set(["contain", "cover"]).has(fit)) throw new Error("--fit must be contain or cover.");

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const defaultLogo = path.resolve(scriptDir, "../assets/观江澜_logo_透明底深绿.png");
const logoPath = path.resolve(args.logo ?? defaultLogo);
const inputPath = path.resolve(args.input);
const outputPath = path.resolve(args.output);
const previewPath = args.preview ? path.resolve(args.preview) : null;

function titleMarkup() {
  const titleX = Math.round(W * 0.095);
  const titleY = Math.round(H * 0.285);
  const columns = titleMode === "double" ? 2 : 1;
  const perColumn = Math.ceil(titleChars.length / columns);
  const output = [];
  for (let column = 0; column < columns; column++) {
    const part = titleChars.slice(column * perColumn, (column + 1) * perColumn);
    const x = titleX + column * titleSize * 1.55;
    output.push(part.map((char, index) =>
      `<text x="${x}" y="${titleY + index * titleSize * 1.04}">${esc(char)}</text>`
    ).join(""));
  }
  return output.join("");
}

function stampMarkup(text) {
  const chars = [...text];
  if (chars.length !== 2) throw new Error("--stamp-text must contain exactly two characters.");
  const size = Math.round(W * 0.085);
  const x = Math.round(W * 0.095);
  const y = Math.round(H * 0.62);
  const radius = Math.round(size * 0.08);
  return `<g transform="translate(${x} ${y})">
    <path d="M ${radius} 0 H ${size-radius} Q ${size} 0 ${size} ${radius} V ${size-radius} Q ${size} ${size} ${size-radius} ${size} H ${radius} Q 0 ${size} 0 ${size-radius} V ${radius} Q 0 0 ${radius} 0 Z" fill="#b84a1b" opacity="0.96"/>
    <text x="${size/2}" y="${size*0.43}" text-anchor="middle" font-size="${size*0.25}" fill="#f7e6c3">${esc(chars[0])}</text>
    <text x="${size/2}" y="${size*0.78}" text-anchor="middle" font-size="${size*0.25}" fill="#f7e6c3">${esc(chars[1])}</text>
  </g>`;
}

function overlaySvg() {
  const bodyStartY = Math.round(H * bodyStartRatio);
  const bodyText = [...dishCopy].map((char, index) =>
    `<text x="${Math.round(W*0.32)}" y="${bodyStartY + index * bodyStep}" font-size="42" stroke="#edf6d8" stroke-width="3" stroke-opacity="0.72" paint-order="stroke">${esc(char)}</text>`
  ).join("");
  const brandLine = esc(args["brand-line"] ?? "观江澜·江景轻养中餐");
  const seriesLine = esc(args["series-line"] ?? "江畔食笺·健康菜");
  const slogan = esc(args.slogan ?? "清爽不油腻，好吃没负担。");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="footerFade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#edf6d8" stop-opacity="0"/>
        <stop offset="48%" stop-color="#edf6d8" stop-opacity="0.58"/>
        <stop offset="100%" stop-color="#edf6d8" stop-opacity="0.92"/>
      </linearGradient>
    </defs>
    <style>
      .serif { font-family: "Songti SC", "Songti", "STSong", serif; }
    </style>
    <g fill="#294721" class="serif">
      <text x="${Math.round(W*0.13)}" y="${Math.round(H*0.066)}" font-size="62" letter-spacing="3">${brandLine}</text>
      <text x="${Math.round(W*0.068)}" y="${Math.round(H*0.132)}" font-size="50" letter-spacing="5">${seriesLine}</text>
      <g font-size="${titleSize}" font-weight="400">${titleMarkup()}</g>
      <path d="M ${Math.round(W*0.285)} ${Math.round(H*0.275)} V ${Math.round(H*0.60)}" stroke="#294721" stroke-width="8" opacity="0.72"/>
      ${bodyText}
    </g>
    ${stampMarkup(args["stamp-text"] ?? "招牌")}
    <rect x="0" y="${Math.round(H*0.885)}" width="${W}" height="${Math.round(H*0.115)}" fill="url(#footerFade)"/>
    <text x="${Math.round(W*0.5)}" y="${Math.round(H*0.968)}" text-anchor="middle" font-family="Songti SC, Songti, STSong, serif" font-size="54" letter-spacing="6" fill="#294721">${slogan}</text>
  </svg>`;
}

await mkdir(path.dirname(outputPath), { recursive: true });
if (previewPath) await mkdir(path.dirname(previewPath), { recursive: true });

const fitOptions = fit === "cover"
  ? { width: W, height: H, fit, position }
  : { width: W, height: H, fit, position, background: { r: 237, g: 246, b: 216, alpha: 1 } };
const fitted = await sharp(inputPath).resize(fitOptions).png().toBuffer();
const logo = await sharp(logoPath).resize({ width: Math.round(W * 0.075) }).png().toBuffer();
const composed = await sharp(fitted)
  .composite([
    { input: Buffer.from(overlaySvg()), top: 0, left: 0 },
    { input: logo, top: Math.round(H * 0.017), left: Math.round(W * 0.03) },
  ])
  .withMetadata({ density: 300 })
  .png({ compressionLevel: 9 })
  .toBuffer();

if (previewPath) await sharp(composed).toFile(previewPath);
await sharp(composed)
  .resize({ width: OUT_W, height: OUT_H, kernel: "lanczos3" })
  .withMetadata({ density: 300 })
  .png({ compressionLevel: 9 })
  .toFile(outputPath);

console.log(JSON.stringify({
  dishName,
  dishCopy,
  titleMode,
  titleSize,
  input: inputPath,
  logo: logoPath,
  preview: previewPath,
  output: outputPath,
  width: OUT_W,
  height: OUT_H,
  density: 300,
}));
