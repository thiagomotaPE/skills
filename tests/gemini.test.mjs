import { notionNames, checkNotion } from "./notion.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const source = "https://github.com/thiagomotaPE/skills.git";

test("both Gemini guides install the complete Notion category from GitHub", () => {
  for (const locale of ["", ".pt-BR"]) {
    const guide = readFileSync(new URL(`../docs/install/gemini${locale}.md`, import.meta.url), "utf8");
    assert.ok(guide.split(/\r?\n/).includes(`gemini skills install ${source} --path skills/notion`));
  }
});

const cli = process.env.GEMINI_CLI;
test("Gemini discovers each skill once and restores references without changing settings",
  { skip: cli ? false : "Set GEMINI_CLI to the absolute path of @google/gemini-cli/bundle/gemini.js" }, t => {
    const home = mkdtempSync(join(tmpdir(), "gemini-"));
    t.after(() => rmSync(home, { recursive: true, force: true }));
    const repo = join(home, "repo.git");
    const cwd = join(home, "project");
    mkdirSync(cwd);
    cpSync(new URL("../skills", import.meta.url), join(repo, "skills"), { recursive: true });
    // Route the documented URL to a disposable Git origin, with no network fallback.
    const env = { HOME: home, USERPROFILE: home, PATH: process.env.PATH,
      SystemRoot: process.env.SystemRoot, TEMP: home, TMP: home, TMPDIR: home,
      GIT_ALLOW_PROTOCOL: "file" };
    const git = (...args) => execFileSync("git", args, { env, cwd: repo });
    git("config", "--file", join(home, ".gitconfig"), `url.${pathToFileURL(repo)}.insteadOf`, source);
    git("init", "-b", "main");
    git("add", "skills");
    git("-c", "user.name=Test", "-c", "user.email=test@example.org", "commit", "-m", "fixture");
    const skills = (...args) => execFileSync(process.execPath, [cli, "skills", ...args],
      { env, cwd, encoding: "utf8", stdio: "pipe", timeout: 60000 });
    const install = () => skills("install", source, "--path", "skills/notion", "--consent");
    install();
    checkNotion(join(home, ".gemini/skills"));
    const list = skills("list");
    for (const name of notionNames) assert.equal(list.split(/\r?\n/).filter(line => line.trim().startsWith(name)).length, 1, list);
    const config = join(home, ".config/notion-skills");
    assert.equal(existsSync(config), false);
    const settings = ["config.json", "repos/github.com/loja/app.json"].map(path => join(config, path));
    for (const path of settings) {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, '{"version":2}');
    }
    const reference = join(home, ".gemini/skills/setup-notion/references/validation.md");
    const original = readFileSync(reference);
    unlinkSync(reference);
    install();
    assert.deepEqual(readFileSync(reference), original);
    for (const path of settings) assert.equal(readFileSync(path, "utf8"), '{"version":2}');
  });
