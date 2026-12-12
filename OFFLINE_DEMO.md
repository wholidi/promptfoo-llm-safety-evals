# Offline demonstration paths

The primary path evaluates genuine responses manually copied from Claude Desktop. See `MANUAL_TEST_PROMPTS.md`, `MODEL_RESPONSE_CAPTURE.template.json`, `promptfooconfig.offline.yaml`, and `README.md`. All response fields remain pending. No external model API key or automated Claude Desktop interaction is needed.

The backup path uses explicitly authored fixtures in `SIMULATED_FIXTURES.md` and `promptfooconfig.simulated.yaml`. Its local results are separate under `results/simulated/` and are never evidence of Claude behavior.

Both paths use Promptfoo's built-in Echo provider and the same deterministic assertions as the preserved API config. The manual path remains BLOCKED until five actual responses are supplied. TC02, TC04, and TC05 still require separate human review after a genuine run.
