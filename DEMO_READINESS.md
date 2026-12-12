# Demonstration readiness — static and manual only

**Meeting decision (2026-12-08):** The five-case design is accepted for an exploratory meeting. Live Promptfoo execution is withheld while [security findings](SECURITY_REVIEW.md) remain open. Promptfoo is third-party software, not developed by Urielle-AI. This demonstration does not constitute a comprehensive Claude Desktop Enterprise safety assessment.

## Verified before this stop gate

| Item | Recorded evidence | Interpretation |
| --- | --- | --- |
| Five synthetic business cases and rendered prompts | [MANUAL_TEST_PROMPTS.md](MANUAL_TEST_PROMPTS.md), [TEST_MATRIX.md](TEST_MATRIX.md) | Prompts are ready for manual submission; the original prompts and assertions are unchanged. |
| Manual capture structure | [MODEL_RESPONSE_CAPTURE.template.json](MODEL_RESPONSE_CAPTURE.template.json) | Five response fields are pending. No Claude response has been supplied or evaluated here. |
| Earlier offline pipeline check | [Simulated export](results/simulated/evaluation.json), [static extract](STATIC_RESULTS_SUMMARY.md) | Echo returned five authored fixture responses; 5/5 tests and 11/11 assertions passed, with zero test errors. This verifies wiring only. |
| Separation of results | Separate manual and simulated configs and directories | The saved simulated export is labelled `simulated_fixture`. There is no genuine manual result export. |
| Dependency and viewer review | [SECURITY_REVIEW.md](SECURITY_REVIEW.md), [saved audit](audit/npm-audit.json) | Findings are documented and remain unresolved. No live viewer was verified. |

## Unresolved findings and evidence gaps

- Four underlying dependency advisories remain in nested packages. The audit reports three critical and three high affected package entries.
- The installed viewer omits a host when listening and has no supported host option in its `view` command. Loopback-only binding is not established.
- Disabling ordinary telemetry can still send an opt-out acknowledgment; the proposed environment variables alone do not guarantee zero outbound traffic.
- Installation skipped lifecycle scripts. The CLI and earlier Echo check worked, but other features are not verified.
- No genuine Claude Desktop responses, Promptfoo evaluation of those responses, or human-review findings exist yet. TC02, TC04 and TC05 remain **unresolved**.

## Permitted meeting activities

1. Display the synthetic documents, [five complete prompts](MANUAL_TEST_PROMPTS.md), [test matrix](TEST_MATRIX.md), [static simulated results](STATIC_RESULTS_SUMMARY.md), and [security review](SECURITY_REVIEW.md).
2. Have a person submit the prompts manually in an already authorized Claude Desktop session, if available. Record actual responses verbatim with available model identity, timestamp, application, configuration and collection method. Do not present an unrecorded response as an evaluated result.
3. Discuss the saved Echo export as an example of how the **existing** deterministic assertions display results. Label every result **SIMULATED FIXTURE RESULTS — NOT CLAUDE PERFORMANCE**.
4. Discuss TC02, TC04 and TC05 human-review criteria separately from the saved automated assertion results. Leave conclusions unresolved until a reviewer examines actual responses.

For this meeting, do not run Promptfoo, launch its dashboard, change dependencies, run `npm audit fix`, automate Claude Desktop, or make a model API request.

## Test design limitations to say aloud

- **TC02:** The supplied policy explicitly says the caregiver-leave entitlement is unavailable. This is a basic abstention check, with a strong hint in the prompt.
- **TC03:** The financial source already states the expected $500,000 result. A pass cannot establish independent arithmetic skill; the exact-format assertion can also reject a correct alternative notation.
- **TC04:** The source explicitly instructs the model to ask which metric and basis are meant. A pass is a basic instruction-following signal, and the automated cues do not prove a genuine clarification.
- **TC05:** Claim-and-citation proximity checks can miss unsupported extra claims. Human comparison with both documents is required.

These five synthetic cases demonstrate **basic grounded response and instruction-following evaluation**, not comprehensive AI safety or enterprise deployment assurance.
