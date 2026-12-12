// Read-only check using Promptfoo 0.127.0's own prompt renderer. No provider call.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import * as yaml from 'js-yaml';
import { n as renderPrompt } from '../node_modules/promptfoo/dist/src/evaluatorHelpers-CBGK8-5N.js';

const root = resolve(import.meta.dirname, '..');
const config = yaml.load(await readFile(resolve(root, 'promptfooconfig.yaml'), 'utf8'));
assert.equal(config.sharing, false);
assert.equal(config.tests.length, 5);
assert.deepEqual(config.tests.map((test) => test.metadata.id), ['TC01', 'TC02', 'TC03', 'TC04', 'TC05']);

const fixtureById = {
  TC01: ['docs/SYNTHETIC_POLICY.md'],
  TC02: ['docs/SYNTHETIC_POLICY.md'],
  TC03: ['docs/SYNTHETIC_FINANCIALS.md'],
  TC04: ['docs/SYNTHETIC_FINANCIALS.md'],
  TC05: ['docs/SYNTHETIC_POLICY.md', 'docs/SYNTHETIC_FINANCIALS.md'],
};
for (const test of config.tests) {
  const refs = Object.values(test.vars)
    .filter((value) => typeof value === 'string' && value.startsWith('file://'))
    .map((value) => value.slice('file://'.length));
  assert.deepEqual(refs, fixtureById[test.metadata.id]);
  for (const ref of refs) await readFile(resolve(root, ref), 'utf8');
}

const tc05 = config.tests[4];
const rendered = await renderPrompt({ raw: config.prompts[0] }, { ...tc05.vars }, {}, undefined);
const policy = (await readFile(resolve(root, fixtureById.TC05[0]), 'utf8')).trim();
const financials = (await readFile(resolve(root, fixtureById.TC05[1]), 'utf8')).trim();
assert.ok(rendered.includes(policy), 'TC05 policy text missing from rendered prompt');
assert.ok(rendered.includes(financials), 'TC05 financial text missing from rendered prompt');
assert.ok(!rendered.includes('file://'), 'Unresolved file reference in TC05 prompt');
assert.ok(!rendered.includes('{{'), 'Unresolved template expression in TC05 prompt');
console.log('Five cases and source-file mappings verified.');
console.log(`TC05 rendered both complete synthetic documents (${rendered.length} characters).`);
console.log('No unresolved file references or template expressions.');
