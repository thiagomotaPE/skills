import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const root = join(import.meta.dirname, "..");
function validate(cwd) {
  return spawnSync(process.execPath, [join(root, "scripts/validate.mjs")], { cwd, encoding: "utf8" });
}

test("distribution passes validation", () => {
  const result = validate(root);
  assert.equal(result.status, 0, result.stderr);
});

function rejects(file, before, after, diagnostic) {
  test(`validation identifies ${diagnostic} in ${file}`, t => {
    const copy = mkdtempSync(join(tmpdir(), "distribution-"));
    t.after(() => rmSync(copy, { recursive: true, force: true }));
    for (const path of ["skills", "README.md", "README.pt-BR.md"]) {
      cpSync(join(root, path), join(copy, path), { recursive: true });
    }
    const path = join(copy, file);
    const original = readFileSync(path, "utf8");
    assert.ok(original.includes(before));
    writeFileSync(path, original.replaceAll(before, after));
    const result = validate(copy);
    assert.equal(result.status, 1);
    assert.ok(result.stderr.includes(diagnostic), result.stderr);
  });
}

const spec = "skills/notion/create-notion-spec/SKILL.md";
rejects(spec, "name: create-notion-spec", "name: typo", "create-notion-spec");
rejects(spec, "interaction.md", "absent.md", "absent.md");
rejects(spec, "[shared publication rules](../setup-notion/references/publication.md)", "rules", "publication.md");
rejects("README.pt-BR.md", "[setup-notion]", "[setup-typo]", "setup-typo");
