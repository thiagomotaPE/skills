import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { release } from "../scripts/release.mjs";

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), "release-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  git("init", "-q", "-b", "main");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.org");
  git("init", "-q", "--bare", ".git/origin");
  git("remote", "add", "origin", ".git/origin");
  for (const path of [".claude-plugin", ".codex-plugin", "skills"]) {
    cpSync(path, join(cwd, path), { recursive: true });
  }
  git("add", ".");
  function push(message) {
    git("commit", "-qm", message, "--allow-empty");
    git("push", "-q", "origin", "main");
    return git("rev-parse", "HEAD");
  }
  return { git, push, cwd };
}

test("first release publishes the complete collection at v1.0.0", async t => {
  const { git, push, cwd } = fixture(t);
  const sha = push("feat!: first collection");
  const published = [];
  await release(cwd, sha, (tag, notes) => published.push({ tag, notes }));
  const log = git("show", "origin/main:CHANGELOG.md");
  assert.match(log, /first collection/);
  assert.equal(published[0].tag, "v1.0.0");
  assert.ok(log.includes(published[0].notes));
  assert.equal(git("rev-parse", "v1.0.0"), git("rev-parse", "origin/main"));
  assert.equal(git("rev-parse", "v1.0.0:skills"), git("rev-parse", sha + ":skills"));
});

test("Conventional Commits synchronize both manifests and preserve earlier notes", async t => {
  const { git, push, cwd } = fixture(t);
  for (const [message, version] of [
    ["docs: first", "1.0.0"],
    ["fix(cli): <img src=x> [link](bad)", "1.0.1"],
    ["feat: new channel", "1.1.0"],
    ["refactor: new path\n\nBREAKING CHANGE: migrate", "2.0.0"],
    ["feat(cli)!: change", "3.0.0"],
  ]) {
    const sha = push(message);
    await release(cwd, sha, () => {});
    const tag = "v" + version;
    for (const plugin of [".claude-plugin", ".codex-plugin"]) {
      assert.equal(JSON.parse(git("show", tag + ":" + plugin + "/plugin.json")).version, version);
    }
    assert.equal(git("rev-parse", tag + ":skills"), git("rev-parse", sha + ":skills"));
    const log = git("show", tag + ":CHANGELOG.md");
    assert.match(log, /docs: first/);
    assert.doesNotMatch(log, /<img|\]\(bad\)/);
  }
});

test("retry repairs a missing release without advancing main and rejects stale pushes", async t => {
  const { git, push, cwd } = fixture(t);
  const sha = push("feat: launch");
  await assert.rejects(release(cwd, sha, () => { throw Error("offline"); }), /offline/);
  const head = git("rev-parse", "origin/main");
  const published = [];
  const publish = (tag, notes) => published.push({ tag, notes });
  git("checkout", "-q", "--detach", sha);
  await release(cwd, sha, publish);
  assert.deepEqual(published, [{ tag: "v1.0.0", notes: "- feat: launch" }]);
  assert.equal(git("rev-parse", "origin/main"), head);
  git("checkout", "-q", "main");
  push("fix: newer");
  await assert.rejects(release(cwd, sha, publish), /stale/);
  assert.equal(published.length, 1);
});

test("publication requires a validated main push", () => {
  const workflow = readFileSync(".github/workflows/release.yml", "utf8");
  assert.doesNotMatch(workflow, /pull_request|always\(/);
  assert.match(workflow, /push:\s+branches: \[main\]/);
  assert.match(workflow, /validate:\s+uses: \.\/\.github\/workflows\/validate.yml/);
  assert.match(workflow, /publish:\s+needs: validate\s+if: .*needs.validate.result == 'success'/);
});

test("all channels have both installation guides in the release", () => {
  for (const channel of ["claude", "codex", "copilot", "skills-sh", "gemini"]) {
    for (const locale of ["", ".pt-BR"]) {
      const guide = "docs/install/" + channel + locale + ".md";
      assert.ok(readFileSync(guide, "utf8").trim(), guide);
      assert.ok(readFileSync("README" + locale + ".md", "utf8").includes(guide), guide);
    }
  }
});

test("only a confirmed missing GitHub release permits creation", async t => {
  const { githubRelease } = await import("../scripts/release.mjs");
  const responses = [503, 200, 404, 201];
  const writes = [];
  t.mock.method(globalThis, "fetch", async (_, options) => {
    if (options.method === "POST") writes.push(JSON.parse(options.body));
    return new Response(null, { status: responses.shift() });
  });
  await assert.rejects(githubRelease("v1.0.0", "notes"), /503/);
  await githubRelease("v1.0.0", "notes");
  assert.equal(writes.length, 0);
  await githubRelease("v1.0.0", "notes");
  assert.deepEqual(writes, [{ tag_name: "v1.0.0", name: "v1.0.0", body: "notes" }]);
});
