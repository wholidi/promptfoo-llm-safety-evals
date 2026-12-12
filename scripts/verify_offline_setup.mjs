// Static checks and a local Echo probe. No model or evaluation request.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
import * as yaml from 'js-yaml';
import { loadApiProvider } from 'promptfoo';
import { n as renderPrompt } from '../node_modules/promptfoo/dist/src/evaluatorHelpers-CBGK8-5N.js';

const require = createRequire(import.meta.url);
const decode = require('./decode_capture.cjs');
const root = resolve(import.meta.dirname, '..');
const readYaml = async (name) => yaml.load(await readFile(resolve(root, name), 'utf8'));
const original = await readYaml('promptfooconfig.yaml');
const manual = await readYaml('promptfooconfig.offline.yaml');
const simulated = await readYaml('promptfooconfig.simulated.yaml');
const template = JSON.parse(await readFile(resolve(root, 'MODEL_RESPONSE_CAPTURE.template.json'), 'utf8'));
const ids = original.tests.map((test) => test.metadata.id);
assert.deepEqual(ids, ['TC01', 'TC02', 'TC03', 'TC04', 'TC05']);
assert.equal(template.cases.length, 5);
assert.ok(template.cases.every((item) => item.actual_model_response === null));
const manualPrompts = await readFile(resolve(root, 'MANUAL_TEST_PROMPTS.md'), 'utf8');
for (let i = 0; i < 5; i++) {
  const rendered = await renderPrompt({ raw: original.prompts[0] }, { ...original.tests[i].vars }, {}, undefined);
  const hash = createHash('sha256').update(rendered, 'utf8').digest('hex');
  assert.equal(template.cases[i].test_id, ids[i]);
  assert.equal(template.cases[i].original_rendered_prompt, rendered);
  assert.equal(template.cases[i].original_prompt_sha256, hash);
  assert.ok(manualPrompts.includes(rendered));
}

for (const [config, origin, folder] of [[manual, 'genuine_manual_claude_desktop', 'manual'], [simulated, 'simulated_fixture', 'simulated']]) {
  assert.equal(config.sharing, false);
  assert.deepEqual(config.providers, ['echo']);
  assert.deepEqual(config.prompts, ['{{ captured_response_b64 }}']);
  assert.equal(config.defaultTest.options.transform, 'file://scripts/decode_capture.cjs');
  assert.equal(config.tests.length, 5);
  for (let i = 0; i < 5; i++) {
    const test = config.tests[i];
    assert.equal(test.metadata.id, ids[i]);
    assert.equal(test.metadata.response_origin, origin);
    assert.equal(test.description, original.tests[i].description);
    assert.deepEqual(test.assert, original.tests[i].assert);
    assert.deepEqual(test.vars, { captured_response_b64: `file://captures/${folder}/${ids[i]}.b64` });
  }
}

const probe = 'ECHO PROBE: {{ literal }}\nNo source document or expected answer is supplied here.\n';
const echo = await loadApiProvider('echo');
const result = await echo.callApi(Buffer.from(probe, 'utf8').toString('base64'));
assert.equal(decode(result.output), probe);
assert.equal(result.cost, 0);

let capturePresent = false;
try { await stat(resolve(root, 'MODEL_RESPONSE_CAPTURE.json')); capturePresent = true; } catch {}
console.log('Exactly five manual and five simulated cases; all original assertions match.');
console.log('Five rendered prompts match the source documents and pending capture template.');
console.log('Echo probe decoded to exactly its input response text, including template markers and trailing newline.');
console.log(capturePresent ? 'Capture file exists; run prepare_manual_capture.mjs before evaluation.' : 'Manual capture status: BLOCKED — no actual response file supplied.');
