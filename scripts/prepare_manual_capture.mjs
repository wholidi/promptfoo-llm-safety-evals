// Gate manual evaluation. Never supplies or edits genuine model response text.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
import * as yaml from 'js-yaml';
import { loadApiProvider } from 'promptfoo';
import { n as renderPrompt } from '../node_modules/promptfoo/dist/src/evaluatorHelpers-CBGK8-5N.js';

const require = createRequire(import.meta.url);
const decode = require('./decode_capture.cjs');
const root = resolve(import.meta.dirname, '..');

async function main() {
  let capture;
  try {
    capture = JSON.parse(await readFile(resolve(root, 'MODEL_RESPONSE_CAPTURE.json'), 'utf8'));
  } catch {
    throw new Error('MODEL_RESPONSE_CAPTURE.json is missing or invalid. Copy the template and fill actual responses.');
  }
  assert.equal(capture.response_origin, 'genuine_manual_claude_desktop');
  assert.equal(capture.cases?.length, 5);
  const original = yaml.load(await readFile(resolve(root, 'promptfooconfig.yaml'), 'utf8'));
  const encoded = [];

  for (let i = 0; i < 5; i++) {
    const item = capture.cases[i];
    const test = original.tests[i];
    assert.equal(item.test_id, test.metadata.id);
    const currentPrompt = await renderPrompt({ raw: original.prompts[0] }, { ...test.vars }, {}, undefined);
    const currentHash = createHash('sha256').update(currentPrompt, 'utf8').digest('hex');
    assert.equal(item.original_rendered_prompt, currentPrompt, `${item.test_id} prompt changed from capture record`);
    assert.equal(item.original_prompt_sha256, currentHash, `${item.test_id} prompt hash mismatch`);
    if (typeof item.actual_model_response !== 'string' || !item.actual_model_response.trim()) {
      throw new Error(`${item.test_id} actual model response is pending`);
    }
    if (typeof item.collection_timestamp_utc !== 'string' || !Number.isFinite(Date.parse(item.collection_timestamp_utc))) {
      throw new Error(`${item.test_id} collection timestamp is pending or invalid`);
    }
    if (item.application_name !== 'Claude Desktop' || item.collection_method !== 'manual copy and paste') {
      throw new Error(`${item.test_id} collection provenance does not match the manual Claude Desktop workflow`);
    }
    encoded.push({ id: item.test_id, response: item.actual_model_response, b64: Buffer.from(item.actual_model_response, 'utf8').toString('base64') });
  }

  const folder = resolve(root, 'captures/manual');
  // Check every existing derived file before writing any new one. Never overwrite.
  for (const entry of encoded) {
    try {
      const existing = await readFile(resolve(folder, `${entry.id}.b64`), 'ascii');
      assert.equal(existing, entry.b64, `${entry.id} encoded response differs from existing local file`);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  await mkdir(folder, { recursive: true });
  for (const entry of encoded) {
    try {
      await writeFile(resolve(folder, `${entry.id}.b64`), entry.b64, { encoding: 'ascii', flag: 'wx' });
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }

  const echo = await loadApiProvider('echo');
  for (const entry of encoded) {
    const rendered = await renderPrompt({ raw: '{{ captured_response_b64 }}' }, { captured_response_b64: `file://captures/manual/${entry.id}.b64` }, {}, echo);
    assert.equal(rendered, entry.b64, `${entry.id} Echo input changed from encoded capture`);
    const echoResult = await echo.callApi(rendered);
    assert.equal(decode(echoResult.output), entry.response, `${entry.id} decoded Echo output changed from actual capture`);
  }
  console.log('READY: five captured responses present and Echo output decodes exactly to each original response.');
  console.log('This check made no model API requests and did not run the Promptfoo evaluation.');
}

main().catch((error) => {
  console.error(`BLOCKED: ${error.message}`);
  process.exitCode = 2;
});
