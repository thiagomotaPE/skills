import { notionNames, checkNotion } from "./notion.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { globSync, cpSync, readdirSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const id = "thiagomotape-skills@thiagomotape";

test("VS Code can resolve the GitHub source and all Notion skills in the Claude format", () => {
  const root = new URL("../", import.meta.url);
  const json = path => JSON.parse(readFileSync(new URL(path, root), "utf8"));
  const marketplace = json(".claude-plugin/marketplace.json");
  const [entry] = marketplace.plugins;
  assert.equal(`${entry.name}@${marketplace.name}`, id);
  const plugin = json(entry.source + ".claude-plugin/plugin.json");
  assert.equal(plugin.name, entry.name);
  assert.ok(plugin.skills.includes("./skills/notion/"));
  for (const name of notionNames) {
    const file = new URL(entry.source + "skills/notion/" + name + "/SKILL.md", root);
    assert.match(readFileSync(file, "utf8"), new RegExp("^name: " + name + "$", "m"));
  }
});

test("Copilot CLI installs and updates the marketplace from Git", { skip: !process.env.TEST_COPILOT }, t => {
  const home = mkdtempSync(join(tmpdir(), "copilot-test-"));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const repo = join(home, "source");
  const config = join(home, ".config", "notion-skills");
  const profile = join(home, ".copilot");
  const env = {
    PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, TEMP: home, TMP: home,
    HOME: home, USERPROFILE: home, COPILOT_HOME: profile, GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_COUNT: "1", GIT_CONFIG_KEY_0: `url.${pathToFileURL(repo).href}.insteadOf`,
    GIT_CONFIG_VALUE_0: "https://example.invalid/skills.git",
    GIT_ALLOW_PROTOCOL: "file", GIT_TERMINAL_PROMPT: "0"
  };
  function run(program, ...args) {
    return execFileSync(program, args, { cwd: home, env, encoding: "utf8", timeout: 30000 });
  }
  const git = (...args) => run("git", "-C", repo, ...args);
  const plugin = (...args) => run(process.env.TEST_COPILOT, "plugin", ...args);
  for (const dir of [".claude-plugin", ".agents", ".codex-plugin", "skills"]) {
    cpSync(new URL("../" + dir, import.meta.url), join(repo, dir), { recursive: true });
  }
  git("init", "-q", "-b", "main");
  function commit() {
    git("add", ".");
    git("-c", "user.name=Test", "-c", "user.email=test@example.org", "commit", "-qm", "fixture");
  }
  commit();
  plugin("marketplace", "add", "https://example.invalid/skills.git");
  const count = JSON.parse(readFileSync(join(repo, ".claude-plugin", "plugin.json"))).skills
    .flatMap(dir => readdirSync(join(repo, dir))).length;
  assert.match(plugin("install", id), new RegExp("Installed " + count + " skills"));
  assert.match(plugin("list"), /thiagomotape-skills@thiagomotape/);
  const copies = globSync("**/setup-notion/SKILL.md", { cwd: profile });
  assert.ok(copies.length, profile);
  for (const copy of copies) checkNotion(join(profile, copy, "../.."));
  mkdirSync(join(config, "repos", "github.com", "loja"), { recursive: true });
  const files = ["config.json", "repos/github.com/loja/app.json"];
  for (const file of files) writeFileSync(join(config, file), JSON.stringify({ file }));
  const manifest = join(repo, ".claude-plugin", "plugin.json");
  const next = JSON.parse(readFileSync(manifest));
  next.version = "99.0.0";
  writeFileSync(manifest, JSON.stringify(next));
  commit();
  plugin("marketplace", "update", "thiagomotape");
  plugin("update", id);
  assert.match(plugin("list"), /99\.0\.0/);
  for (const file of files) assert.equal(readFileSync(join(config, file), "utf8"), JSON.stringify({ file }));
});
