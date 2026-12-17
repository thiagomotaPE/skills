import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function discover(read) {
  const catalog = read('.agents/plugins/marketplace.json');
  assert.equal(catalog.name, 'thiagomotape');
  assert.equal(catalog.plugins.length, 1);
  const [entry] = catalog.plugins;
  assert.equal(entry.name, 'thiagomotape-skills');
  assert.deepEqual(entry.source, {source: 'local', path: './'});
  const plugin = read(entry.source.path + '.codex-plugin/plugin.json');
  assert.equal(plugin.name, entry.name, 'plugin.json name must match Codex marketplace');
  assert.equal(plugin.author.name, 'Thiago Mota');
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
  return plugin;
}

const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));

test('Codex can resolve the collection from the marketplace', () => {
  discover(read);
  assert.throws(() => discover(path => path === './.codex-plugin/plugin.json'
    ? {...read(path), name: 'broken'} : read(path)), /plugin.json name/);
});

import { cpSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { execSync, spawn } from 'node:child_process';
import { createInterface } from 'node:readline';

async function listSkills(options) {
  const server = spawn('codex app-server', {...options, shell: true, stdio: ['pipe','pipe','ignore']});
  const send = (id, method, params) => server.stdin.write(JSON.stringify({id, method, params}) + '\n');
  const timer = setTimeout(() => server.stdin.end(), 15000);
  try {
    send(0, 'initialize', {clientInfo: {name: 'test', version: '1'}});
    for await (const line of createInterface({input: server.stdout})) {
      const message = JSON.parse(line);
      if (message.error) throw Error(JSON.stringify(message.error));
      if (message.id === 0) send(1, 'skills/list', {});
      if (message.id === 1) return message.result.data[0].skills;
    }
    assert.fail('No skills/list response from Codex');
  } finally {
    clearTimeout(timer);
    server.stdin.end();
    if (server.exitCode === null) await new Promise(resolve => server.once('exit', resolve));
  }
}

test('Codex installs and refreshes the bundle in an empty profile', {
  skip: process.env.TEST_CODEX !== '1',
}, async t => {
  const home = mkdtempSync(join(tmpdir(), 'codex-test-'));
  t.after(() => rm(home, {recursive:true, force:true, maxRetries:5}));
  const options = {cwd: home, env: {
    PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, TEMP: tmpdir(),
    HOME: home, USERPROFILE: home, CODEX_HOME: home,
  }};
  const cli = command => execSync('codex plugin ' + command, {...options, stdio:'pipe', timeout:15000});
  for (const path of ['.agents/plugins', '.codex-plugin', 'skills']) {
    cpSync(join(import.meta.dirname, '..', path), join(home, 'source', path), {recursive:true});
  }
  cli('marketplace add ./source');
  const settings = ['config.json','repos/github.com/example/app.json']
    .map(path => join(home, '.config/notion-skills', path));
  const manifest = join(home, 'source/.codex-plugin/plugin.json');
  const plugin = discover(read);
  for (const version of [plugin.version, '999.0.0']) {
    writeFileSync(manifest, JSON.stringify({...plugin,version}));
    cli('add thiagomotape-skills@thiagomotape');
    const skills = await listSkills(options);
    for (const name of ['create-notion-spec','create-notion-task','setup-notion']) {
      const found = skills.filter(s => s.enabled && s.name.split(':').at(-1) === name);
      assert.equal(found.length, 1, name);
      assert.equal(found[0].pluginId, 'thiagomotape-skills@thiagomotape');
      assert.ok(found[0].path.includes(version));
      const rules = join(dirname(found[0].path), '../setup-notion/references/publication.md');
      assert.ok(readFileSync(rules, 'utf8').length);
    }
    for (const path of settings) {
      if (version === plugin.version) {
        mkdirSync(dirname(path), {recursive:true});
        writeFileSync(path, '{}\n');
      } else assert.equal(readFileSync(path,'utf8'), '{}\n');
    }
  }
});
