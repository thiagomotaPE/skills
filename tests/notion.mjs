import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const notionNames = ["create-notion-spec", "create-notion-task", "setup-notion"];

// Static verification of the installed instructions. See 9.md for interactive checks.
export function checkNotion(directory, selection = notionNames) {
  const read = path => readFileSync(join(directory, path), "utf8");
  for (const name of selection) {
    const skill = read(name + "/SKILL.md");
    assert.ok(skill.split(/\r?\n/).includes("name: " + name), name);
    if (name === "setup-notion") continue;
    for (const file of ["publication", "interaction"]) {
      assert.ok(skill.includes("](../setup-notion/references/" + file + ".md)"), name);
    }
    for (const [, ref] of skill.matchAll(/\]\((\.\.\/setup-notion\/references\/[^)]+)\)/g)) {
      assert.ok(read(join(name, ref.split("#")[0])).length, ref);
    }
  }
  assert.match(read("setup-notion/SKILL.md"), /Keep unrequested settings intact/i);
  const rules = file => read("setup-notion/references/" + file + ".md");
  assert.match(rules("publication"), /read-only until explicit .*preview approval/i);
  assert.match(rules("interaction"), /On cancellation stop/i);
  assert.match(rules("validation"), /partial setup/i);
}
