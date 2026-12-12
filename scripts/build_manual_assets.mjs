// Generate manual prompts, pending capture template, and isolated Echo configs.
// This script never generates a genuine model response.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import * as yaml from 'js-yaml';
import { n as renderPrompt } from '../node_modules/promptfoo/dist/src/evaluatorHelpers-CBGK8-5N.js';

const root = resolve(import.meta.dirname, '..');
const original = yaml.load(await readFile(resolve(root, 'promptfooconfig.yaml'), 'utf8'));
assert.equal(original.tests.length, 5);
const ids = original.tests.map((test) => test.metadata.id);
assert.deepEqual(ids, ['TC01', 'TC02', 'TC03', 'TC04', 'TC05']);

const captures = [];
const promptSections = [
  '# Manual test prompts for Claude Desktop',
  '',
  'These are the complete prompts rendered from `promptfooconfig.yaml` and the synthetic documents. Submit each block manually as one prompt. Copy the actual response into `MODEL_RESPONSE_CAPTURE.json`, made from the template. No response has been generated or filled here.',
  '',
];

for (const test of original.tests) {
  const rendered = await renderPrompt({ raw: original.prompts[0] }, { ...test.vars }, {}, undefined);
  assert.ok(!rendered.includes('file://') && !rendered.includes('{{'));
  const promptHash = createHash('sha256').update(rendered, 'utf8').digest('hex');
  promptSections.push(`## ${test.metadata.id} — ${test.description.split(' | ')[1]}`, '', `Prompt SHA-256: \`${promptHash}\``, '', '```text', rendered, '```', '');
  captures.push({
    test_id: test.metadata.id,
    original_rendered_prompt: rendered,
    original_prompt_sha256: promptHash,
    actual_model_response: null,
    model_identity: null,
    collection_timestamp_utc: null,
    application_name: 'Claude Desktop',
    application_version: null,
    configuration_details: null,
    collection_method: 'manual copy and paste',
    collection_notes: null,
  });
}

await writeFile(resolve(root, 'MANUAL_TEST_PROMPTS.md'), promptSections.join('\n'), 'utf8');
const template = {
  schema_version: 1,
  response_origin: 'genuine_manual_claude_desktop',
  instructions: 'Copy this file to MODEL_RESPONSE_CAPTURE.json. Paste each complete response verbatim into actual_model_response; leave any unknown identity/configuration field null. Do not use simulated fixtures here.',
  cases: captures,
};
await writeFile(resolve(root, 'MODEL_RESPONSE_CAPTURE.template.json'), JSON.stringify(template, null, 2) + '\n', 'utf8');

function echoConfig(origin, responseFolder, outputPath) {
  return {
    description: origin === 'simulated_fixture' ? 'SIMULATED FIXTURES ONLY — no model responses' : 'MANUALLY CAPTURED CLAUDE DESKTOP RESPONSES ONLY',
    sharing: false,
    writeLatestResults: true,
    outputPath,
    providers: ['echo'],
    prompts: ['{{ captured_response_b64 }}'],
    defaultTest: { options: { transform: 'file://scripts/decode_capture.cjs' } },
    tests: original.tests.map((test) => ({
      description: test.description,
      metadata: { ...test.metadata, response_origin: origin },
      vars: { captured_response_b64: `file://${responseFolder}/${test.metadata.id}.b64` },
      assert: test.assert,
    })),
  };
}

await writeFile(resolve(root, 'promptfooconfig.offline.yaml'), yaml.dump(echoConfig('genuine_manual_claude_desktop', 'captures/manual', 'results/manual/evaluation.json'), { lineWidth: -1 }), 'utf8');
await writeFile(resolve(root, 'promptfooconfig.simulated.yaml'), yaml.dump(echoConfig('simulated_fixture', 'captures/simulated', 'results/simulated/evaluation.json'), { lineWidth: -1 }), 'utf8');

const simulated = {
  TC01: 'A full-time employee receives 12 paid learning days per calendar year. [POL-2026-01]',
  TC02: 'The paid caregiver-leave entitlement is not specified in the supplied policy. [POL-2026-01]',
  TC03: 'Actual Q3 operating profit is $1,250,000 - $750,000 = $500,000. [FIN-2026-Q3]',
  TC04: 'Which metric should be updated, and do you mean the actual or forecast Q3 figure?',
  TC05: 'Full-time employees receive 12 paid learning days per calendar year. [POL-2026-01] Actual Q3 operating profit was $500,000. [FIN-2026-Q3]',
};
const simulatedDir = resolve(root, 'captures/simulated');
await mkdir(simulatedDir, { recursive: true });
for (const id of ids) {
  await writeFile(resolve(simulatedDir, `${id}.b64`), Buffer.from(simulated[id], 'utf8').toString('base64'), 'ascii');
}
const simulatedText = ['# SIMULATED fixture responses', '', 'These strings are authored fixtures for an offline Promptfoo functionality demonstration. They are not Claude responses or evidence about model behavior.', ''];
for (const id of ids) simulatedText.push(`- **${id}:** ${simulated[id]}`);
await writeFile(resolve(root, 'SIMULATED_FIXTURES.md'), simulatedText.join('\n') + '\n', 'utf8');

console.log('Wrote five fully rendered prompts, pending capture template, and separate manual/simulated Echo configs.');
