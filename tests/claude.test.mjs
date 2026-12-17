import { notionNames, checkNotion } from "./notion.mjs";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync, readdirSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
function manifest(name) {
  const path = `.claude-plugin/${name}.json`;
  try {
    return JSON.parse(readFileSync(new URL(path, root), "utf8"));
  } catch (error) {
    throw new Error(`${path}: ${error.message}`);
  }
}

test("Claude Code marketplace installs the complete collection from this repository", () => {
  const marketplace = manifest("marketplace");
  assert.equal(marketplace.name, "thiagomotape");
  assert.equal(marketplace.owner.name, "Thiago Mota");
  assert.equal(marketplace.plugins.length, 1);
  const [entry] = marketplace.plugins;
  assert.equal(entry.source, "./");
  assert.equal(entry.name, "thiagomotape-skills");

  const plugin = manifest("plugin");
  assert.equal(plugin.name, entry.name);
  assert.equal(plugin.author.name, "Thiago Mota");
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
  const categories = readdirSync(new URL("skills/", root), { withFileTypes: true })
    .filter(item => item.isDirectory())
    .map(item => `./skills/${item.name}/`);
  assert.deepEqual(plugin.skills.toSorted(), categories.sort());
  const names = plugin.skills.flatMap(path => readdirSync(new URL(path, root))
    .filter(name => readFileSync(new URL(`${path}${name}/SKILL.md`, root), "utf8").length));
  assert.equal(new Set(names).size, names.length);
  for (const name of notionNames) {
    assert.ok(names.includes(name), `Missing Claude skill: ${name}`);
  }
});

test("Claude installs in a clean profile and rejects invalid plugin metadata", { skip: !process.env.TEST_CLAUDE }, t => {
  const profile = mkdtempSync(join(tmpdir(), "claude-test-"));
  t.after(() => rmSync(profile, { recursive: true, force: true }));
  const plugin = (...args) => spawnSync("claude", ["plugin", ...args], {
    cwd: profile, timeout: 30000,
    encoding: "utf8",
    env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, TEMP: profile, TMP: profile,
      HOME: profile, USERPROFILE: profile, CLAUDE_CONFIG_DIR: profile, CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1" }
  });
  const validate = path => plugin("validate", path);
  for (const file of ["marketplace", "plugin"]) {
    const result = validate(fileURLToPath(new URL(`.claude-plugin/${file}.json`, root)));
    assert.equal(result.status, 0, result.error?.message ?? result.stdout + result.stderr);
    if (file === "plugin") {
      for (const skill of notionNames) {
        assert.ok(result.stdout.includes(`thiagomotape-skills:${skill}`), result.stdout);
      }
    }
  }
  for (const args of [["marketplace", "add", resolve(fileURLToPath(root))], ["install", "thiagomotape-skills@thiagomotape"]]) {
    const result = plugin(...args);
    assert.equal(result.status, 0, result.error?.message ?? result.stdout + result.stderr);
  }
  const installed = JSON.parse(readFileSync(join(profile, "plugins/installed_plugins.json")));
  const entries = installed.plugins["thiagomotape-skills@thiagomotape"];
  assert.equal(entries.length, 1);
  checkNotion(join(entries[0].installPath, "skills/notion"));
  const folder = join(profile, ".claude-plugin");
  mkdirSync(folder);
  const path = join(folder, "plugin.json");
  writeFileSync(path, JSON.stringify({ ...manifest("plugin"), name: 42 }));
  const result = validate(path);
  assert.equal(result.status, 1);
  assert.match(result.stdout + result.stderr, /name:/);
});
