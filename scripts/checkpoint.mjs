// Run from the repository root. See the redesign skill for stage boundaries.
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync, readdirSync, statSync, mkdirSync, renameSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const [action, batch, stage, ...args] = process.argv.slice(2);
if (!['check', 'done', 'list'].includes(action) || !/^[\w-]+$/.test(batch ?? '') ||
    (action !== 'list' && !/^[\w.-]+$/.test(stage ?? ''))) {
  throw Error('Usage: checkpoint.mjs list BATCH | check|done BATCH STAGE [--in path] [--value text] [--out path] [--remote key=id]');
}
// Independent atomic stage records let parallel designers share one batch directory.
const dir = join('prospects/_batches', batch);
if (action === 'list') {
  for (const name of existsSync(dir) ? readdirSync(dir).filter(n => n.endsWith('.json')).sort() : []) {
    const record = JSON.parse(readFileSync(join(dir, name)));
    console.log(name.slice(0, -5), ...record.outputs.map(o => o.path), record.remote);
  }
  process.exit(0);
}
const inputs = [], outputs = [], values = [], remote = {};
for (let i = 0; i < args.length; i += 2) {
  const [flag, value] = args.slice(i, i + 2);
  if (!value) throw Error('Missing value for ' + flag);
  if (flag === '--in') inputs.push(value);
  else if (flag === '--out') outputs.push(value);
  else if (flag === '--value') values.push(value);
  else if (flag === '--remote' && value.includes('=')) {
    const split = value.indexOf('=');
    remote[value.slice(0, split)] = value.slice(split + 1);
  } else throw Error('Unknown argument ' + flag);
}
function digest(value) { return createHash('sha256').update(value).digest('hex'); }
function fingerprint(path) {
  if (statSync(path).isDirectory()) {
    return digest(JSON.stringify(readdirSync(path).sort().map(n => [n, fingerprint(join(path, n))])));
  }
  return digest(readFileSync(path));
}
const file = join(dir, stage + '.json');
const previous = existsSync(file) ? JSON.parse(readFileSync(file)) : null;
if (action === 'check' && !previous) { console.log('pending'); process.exit(1); }
const snapshot = paths => paths.map(path => ({ path, hash: fingerprint(path) }));
const input = snapshot(inputs);
if (action === 'check') {
  const same = JSON.stringify([input, values]) === JSON.stringify([previous.input, previous.values]);
  const intact = previous.outputs.every(o => existsSync(o.path) && fingerprint(o.path) === o.hash);
  console.log(same && intact ? 'current' : 'stale', previous.remote);
  process.exit(same && intact ? 0 : 1);
}
if (!outputs.length && !Object.keys(remote).length) throw Error('Record a local output or a remote ID');
const record = { input, values, outputs: snapshot(outputs), remote };
mkdirSync(dirname(file), { recursive: true });
const temp = file + '.' + randomUUID();
writeFileSync(temp, JSON.stringify(record, null, 2) + '\n');
renameSync(temp, file);
