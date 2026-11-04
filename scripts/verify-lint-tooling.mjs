import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";
import { ESLint } from "eslint";
import { parseForESLint } from "@typescript-eslint/parser";

const require = createRequire(import.meta.url);
const estreeRequire = createRequire(
  require.resolve("@typescript-eslint/typescript-estree")
);
const modern = estreeRequire("minimatch");
const modernVersion = estreeRequire("minimatch/package.json").version;

// Only TypeScript's modern matcher is overridden. ESLint's v3 callers need
// the callable CommonJS API and are outside GHSA-g3hv-75wg-m249's corrected
// affected range (>=7.0.0 <11.0.1).
assert.equal(modernVersion, "11.0.4");
assert.equal(typeof require("minimatch"), "function");
const lock = JSON.parse(
  readFileSync(new URL("../package-lock.json", import.meta.url), "utf8")
);
for (const [location, dependency] of Object.entries(lock.packages)) {
  if (!/(?:^|\/)node_modules\/minimatch$/.test(location)) continue;
  const [major, minor, patch] = dependency.version.split(".").map(Number);
  const affected =
    major >= 7 &&
    (major < 11 || (major === 11 && minor === 0 && patch < 1));
  assert.equal(affected, false, `Affected matcher in lockfile: ${location}`);
}


for (const [file, pattern, expected] of [
  ["app/page.tsx", "**/*.tsx", true],
  ["app/page.tsx", "**/*.ts", false],
  ["components/Hero.tsx", "**/*.{ts,tsx}", true],
  [".lint-tooling-probe.ts", "*.ts", true],
  ["lib/news.ts", "app/*.ts", false],
]) {
  assert.equal(modern.minimatch(file, pattern, { dot: true }), expected);
}

// Exercise the actual TypeScript parser path that uses the overridden
// matcher, including allowDefaultProject matching for a virtual dotfile.
const parsed = parseForESLint("export const answer: number = 42;", {
  filePath: path.join(process.cwd(), ".lint-tooling-probe.ts"),
  tsconfigRootDir: process.cwd(),
  projectService: { allowDefaultProject: [".lint-tooling-probe.ts"] },
});
assert.ok(parsed.services.program, "TypeScript project service must work");

const eslint = new ESLint();
const [result] = await eslint.lintText(
  `"use client";
import { useState } from "react";
export default function Probe({ enabled }: { enabled: boolean }) {
  if (enabled) useState(0);
  const unused = 1;
  return <img src="/lint-probe.jpg" />;
}`,
  { filePath: "app/lint-tooling-probe.tsx" }
);
const detectedRules = new Set(result.messages.map((message) => message.ruleId));
for (const rule of [
  "@typescript-eslint/no-unused-vars",
  "react-hooks/rules-of-hooks",
  "jsx-a11y/alt-text",
  "@next/next/no-img-element",
]) {
  assert.ok(detectedRules.has(rule), `Expected lint rule to detect ${rule}`);
}
assert.equal(await eslint.isPathIgnored("app/page.tsx"), false);
assert.equal(await eslint.isPathIgnored(".next/server/app/page.js"), true);
assert.equal(await eslint.isPathIgnored(".vercel/output/index.js"), true);

console.log(
  "Lint tooling checks passed: matcher APIs, TypeScript project service, " +
    "React/Next/accessibility rules, and file ignores."
);
