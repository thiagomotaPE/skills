import { notionNames, checkNotion } from "./notion.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";

function commands(locale) {
  const guide = readFileSync(new URL(`../docs/install/skills-sh${locale}.md`, import.meta.url), "utf8");
  return [...guide.matchAll(/^npx skills add thiagomotaPE\/skills -a cursor --skill (.+)$/gm)]
    .map(match => match[1].trim().split(/\s+/).sort());
}

test("both guides offer complete and selective installs with shared setup", () => {
  for (const locale of ["", ".pt-BR"]) {
    assert.deepEqual(commands(locale), [notionNames, [notionNames[0], notionNames[2]], [notionNames[1], notionNames[2]]]);
  }
});
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const cli = process.env.SKILLS_CLI;
test("skills.sh discovers nested skills and restores installed references without touching settings",
  { skip: cli ? false : "Set SKILLS_CLI to the absolute path of skills/bin/cli.mjs" }, t => {
    const root = fileURLToPath(new URL("../", import.meta.url));
    for (const selection of commands("")) {
      const home = mkdtempSync(join(tmpdir(), "skills-sh-"));
      t.after(() => rmSync(home, { recursive: true, force: true }));
      const cwd = join(home, "project");
      mkdirSync(cwd);
      const install = () => execFileSync(process.execPath,
        [cli, "add", root, "-a", "cursor", "--skill", ...selection, "-y"],
        { cwd, env: { HOME: home, USERPROFILE: home, PATH: process.env.PATH,
          SystemRoot: process.env.SystemRoot, DISABLE_TELEMETRY: "1" } });
      install();
      const installed = join(cwd, ".agents/skills");
      assert.deepEqual(readdirSync(installed).sort(), selection);
      const config = join(home, ".config/notion-skills");
      assert.equal(existsSync(config), false);
      checkNotion(installed, selection);
      const settings = ["config.json", "repos/github.com/loja/app.json"].map(path => join(config, path));
      for (const path of settings) {
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, '{"version":2}');
      }
      const validation = join(installed, "setup-notion/references/validation.md");
      const original = readFileSync(validation);
      unlinkSync(validation);
      assert.equal(existsSync(validation), false);
      for (const name of selection) {
        if (name === "setup-notion") continue;
        const instructions = readFileSync(join(installed, name, "SKILL.md"), "utf8");
        assert.match(instructions, /unavailable.*pause.*missing resource.*reinstall.*setup-notion\/references.*reload/i, name);
      }
      install();
      checkNotion(installed, selection);
      assert.deepEqual(readFileSync(validation), original);
      for (const path of settings) assert.equal(readFileSync(path, "utf8"), '{"version":2}');
    }
  });
