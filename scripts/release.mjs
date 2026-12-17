import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function nextTag(previous, messages) {
  if (!previous) return "v1.0.0";
  const [major, minor, patch] = previous.slice(1).split(".").map(Number);
  const types = messages.map(m => /^(\w+)(?:\([^)\n]+\))?(!)?: /.exec(m));
  if (types.some(type => type?.[2]) || messages.some(m => /^BREAKING[ -]CHANGE: /m.test(m))) {
    return `v${major + 1}.0.0`;
  }
  if (types.some(type => type?.[1] === "feat")) return `v${major}.${minor + 1}.0`;
  if (types.some(type => type?.[1] === "fix")) return `v${major}.${minor}.${patch + 1}`;
}

function bullet(message) {
  const subject = message.split("\n")[0].replace(/[\\`*_{}[\]()<>!#&|~@]/g, c => "&#" + c.charCodeAt(0) + ";");
  return "- " + subject;
}

export async function release(cwd, sha, publish) {
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  const remote = git("ls-remote", "--exit-code", "origin", "refs/heads/main").split("\t")[0];
  const previous = git("tag", "--merged", remote, "--sort=-version:refname")
    .split("\n").find(tag => /^v\d+\.\d+\.\d+$/.test(tag));
  if (git("rev-parse", "HEAD") !== sha) throw Error("stale checkout");
  const retry = previous && git("rev-parse", previous) === remote &&
    git("rev-parse", previous + "^") === sha;
  if (remote !== sha && !retry) throw Error("stale push to main");

  // Reconcile a successful atomic push followed by an interrupted API call.
  if (previous) {
    const log = git("show", previous + ":CHANGELOG.md");
    const notes = log.split("\n## ")[1]?.split("\n").slice(1).join("\n").trim();
    if (!notes || !log.startsWith("# Changelog\n\n## " + previous + "\n")) {
      throw Error("Invalid changelog for " + previous);
    }
    await publish(previous, notes);
    if (retry) return;
  }
  const range = previous ? previous + ".." + sha : sha;
  const messages = git("log", "--no-merges", "--format=%B%x00", range)
    .split("\0").map(m => m.trim()).filter(Boolean);
  const tag = nextTag(previous, messages);
  if (!tag) return;
  const notes = messages.map(bullet).join("\n");
  const files = [".claude-plugin/plugin.json", ".codex-plugin/plugin.json"];
  for (const file of files) {
    const path = join(cwd, file);
    const source = readFileSync(path, "utf8");
    const expected = (previous ?? tag).slice(1);
    if (JSON.parse(source).version !== expected) throw new Error("Unexpected version in " + file);
    const updated = source.replace(/"version"\s*:\s*"[^"]+"/, '"version": "' + tag.slice(1) + '"');
    if (JSON.parse(updated).version !== tag.slice(1)) throw new Error("Cannot update " + file);
    writeFileSync(path, updated);
  }

  const history = previous ? git("show", previous + ":CHANGELOG.md").replace(/^# Changelog\s+/, "\n\n") : "";
  writeFileSync(join(cwd, "CHANGELOG.md"), `# Changelog\n\n## ${tag}\n\n${notes}${history}\n`);
  git("add", "CHANGELOG.md", ...files);
  git("commit", "-m", "chore: release " + tag);
  git("tag", tag);
  git("push", "-q", "--atomic", "origin", "HEAD:refs/heads/main", "refs/tags/" + tag);
  await publish(tag, notes);
}

export async function githubRelease(tag, notes) {
  const { GITHUB_API_URL, GITHUB_REPOSITORY, GH_TOKEN } = process.env;
  const url = GITHUB_API_URL + "/repos/" + GITHUB_REPOSITORY + "/releases";
  const headers = { Authorization: "Bearer " + GH_TOKEN, "Content-Type": "application/json" };
  const existing = await fetch(url + "/tags/" + tag, { headers });
  if (existing.status === 200) return;
  if (existing.status !== 404) throw Error("Release lookup failed: " + existing.status);
  const created = await fetch(url, {
    headers,
    method: "POST",
    body: JSON.stringify({ tag_name: tag, name: tag, body: notes }),
  });
  if (created.status !== 201) throw Error("Release creation failed: " + created.status);
}

if (import.meta.main) {
  const { GITHUB_SHA, GITHUB_REF, GITHUB_EVENT_NAME, GH_TOKEN } = process.env;
  if (!GH_TOKEN || !GITHUB_SHA || GITHUB_REF !== "refs/heads/main" || GITHUB_EVENT_NAME !== "push") {
    throw Error("Expected a GitHub Actions push to main");
  }
  await release(process.cwd(), GITHUB_SHA, githubRelease);
}
