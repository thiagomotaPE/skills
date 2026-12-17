import assert from "node:assert/strict";
import { globSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";

const read = file => readFileSync(file, "utf8").replaceAll("\r\n", "\n");
const skills = new Map();
for (const category of readdirSync("skills")) {
  for (const name of readdirSync(join("skills", category))) {
    const file = `skills/${category}/${name}/SKILL.md`;
    const content = read(file);
    assert.ok(!skills.has(name), `${file}: duplicate skill`);
    const metadata = content.match(/^---\n([\s\S]*?)\n---\n/)?.[1];
    assert.ok(metadata, `${file}: missing frontmatter`);
    assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, file);
    assert.equal(metadata.match(/^name: (.+)$/m)?.[1], name, `${file}: name`);
    assert.match(metadata, /^description: \S.+$/m, `${file}: description`);
    skills.set(name, file);
  }
}
for (const name of ["setup-notion", "create-notion-spec", "create-notion-task"]) {
  assert.equal(skills.get(name), `skills/notion/${name}/SKILL.md`);
}

for (const file of globSync("skills/**/*.md")) {
  for (const [, link] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
    if (/^https?:/.test(link)) continue;
    const [path, anchor] = link.split("#");
    const target = read(path ? join(dirname(file), path) : file);
    assert.ok(target.trim(), `${file}: empty reference ${link}`);
    if (anchor) {
      const headings = [...target.matchAll(/^#+ (.+)$/gm)];
      assert.ok(headings.some(([, title]) => title.toLowerCase().replaceAll(" ", "-") === anchor),
        `${file}: missing heading in ${link}`);
    }
  }
}

for (const name of ["create-notion-spec", "create-notion-task"]) {
  const dependency = "../setup-notion/references/publication.md";
  assert.ok(read(skills.get(name)).includes(`](${dependency})`), `${name}: missing ${dependency}`);
}

for (const file of ["README.md", "README.pt-BR.md"]) {
  const missing = new Map(skills);
  let category;
  for (const line of read(file).split("\n")) {
    if (line.startsWith("### ")) category = line.slice(4).trim().toLowerCase();
    if (!line.startsWith("|") || !line.includes("](skills/")) continue;
    const [, link, description, example] = line.split("|").map(cell => cell.trim());
    const [, name, path] = link.match(/^\[([^\]]+)\]\(([^)]+)\)$/) ?? [];
    assert.ok(missing.has(name), `${file}: unknown or duplicate ${link}`);
    assert.equal(path, missing.get(name), `${file}: wrong link for ${name}`);
    assert.equal(category, path.split("/")[1], `${file}: wrong category for ${name}`);
    assert.ok(description && example, `${file}: missing description or example for ${name}`);
    missing.delete(name);
  }
  assert.equal(missing.size, 0, `${file}: missing ${[...missing.keys()].join(", ")}`);
}
