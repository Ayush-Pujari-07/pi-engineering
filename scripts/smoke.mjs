// Exercise the installed Pi CLI without loading the developer's profile or calling a model.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../', import.meta.url));
const cwd = mkdtempSync(join(tmpdir(), 'pi engineering '));
function pi(args, input = '') {
  return execFileSync('pi', ['--agent-dir', join(cwd, 'agent'), ...args], {
    cwd, input, encoding: 'utf8', timeout: 30000,
    env: { HOME: cwd, PATH: process.env.PATH, PI_OFFLINE: '1' },
  });
}
try {
  pi(['install', source]);
  const requests = [{ type: 'get_commands' }, { type: 'prompt', message: '/engineering' }];
  const events = pi(['--offline', '--no-approve', '--no-session', '--mode', 'rpc'],
    requests.map(request => JSON.stringify(request)).join('\n') + '\n').trim().split('\n').map(line => JSON.parse(line));
  const commands = events.find(event => event.command === 'get_commands')?.data?.commands;
  const names = ['engineering', 'plan', 'review', 'verify', 'learn', 'handoff',
    'skill:code-review', 'skill:feature-development', 'skill:project-onboarding', 'skill:researcher',
    'skill:scout', 'skill:systematic-debugging', 'skill:verification', 'skill:worker'];
  for (const name of names) assert.equal(commands.filter(command => command.name === name).length, 1, name);
  const status = events.find(event => event.method === 'notify' && event.message.startsWith('Pi Engineering'));
  assert.equal(status?.message.match(/primary only \(not configured\)/g)?.length, 3);
  assert.match(status.message, /\/engineering help/);
  pi(['remove', source]);
  console.log('Local install, 14 commands, primary-only status and removal passed.');
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
