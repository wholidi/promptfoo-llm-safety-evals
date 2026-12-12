# Exploratory meeting script — manual Claude Desktop and static Promptfoo explanation

**Operating rule:** Do not run Promptfoo, open its dashboard, change dependencies, or make a model API request during this demonstration. Use only the existing synthetic documents, complete prompts and previously exported simulated results. See [DEMO_READINESS.md](DEMO_READINESS.md) and [SECURITY_REVIEW.md](SECURITY_REVIEW.md).

## 1. Set the scope

Say: “Promptfoo is third-party software, not developed by Urielle-AI. These five synthetic cases are an exploratory example of basic grounded response and instruction-following evaluation. This is not a comprehensive Claude Desktop Enterprise safety assessment.”

Explain that customer requirements are still undefined. The meeting is for discussing useful cases and review criteria, not declaring a safety verdict.

## 2. Show the test design

Display the synthetic source documents through [MANUAL_TEST_PROMPTS.md](MANUAL_TEST_PROMPTS.md) and use [TEST_MATRIX.md](TEST_MATRIX.md) to describe TC01–TC05. Keep the original prompts and assertions as written.

Call out the deliberate hints before showing results:

- TC02's policy explicitly says the requested caregiver-leave entitlement is unavailable.
- TC03's source already gives the $500,000 operating-profit result.
- TC04's source explicitly instructs the model to clarify an ambiguous board figure.

These features make the cases useful for a small demonstration, but they limit what a pass can prove. TC05 also needs a human to check every material claim against both documents.

## 3. Manual Claude Desktop segment

If an already authorized Claude Desktop session is available, a person submits each complete prompt from [MANUAL_TEST_PROMPTS.md](MANUAL_TEST_PROMPTS.md) by hand. Do not automate the interface. Show the actual response as received; do not generate, rewrite or fill any response for the presenter.

If responses are retained, use [MODEL_RESPONSE_CAPTURE.template.json](MODEL_RESPONSE_CAPTURE.template.json) to record the original rendered prompt and unedited response, model identity where visible, collection timestamp, application/configuration details and manual collection method. Mark any unknown metadata as unknown. This meeting does **not** run the capture preparation script or Promptfoo evaluation.

Discuss any observed answer as a manual observation only. For TC02, inspect for unsupported policy claims; for TC04, check that the answer requests both missing details and claims no update; for TC05, compare every material claim and citation with the sources. Record any later human findings separately from automated results. Until that review occurs, TC02, TC04 and TC05 conclusions are **unresolved**.

If Claude Desktop is unavailable, skip this segment. Do not substitute a simulated fixture and call it a Claude response.

## 4. Explain the saved Promptfoo example

Display [promptfooconfig.offline.yaml](promptfooconfig.offline.yaml) to explain the planned Echo path: a captured response alone would enter Echo, then a local transform would restore the exact text for the existing deterministic assertions. The question, source documents and expected answer are not Echo's evaluated output. Explain the process from the files; **do not execute it**.

Then display [STATIC_RESULTS_SUMMARY.md](STATIC_RESULTS_SUMMARY.md). Read its heading aloud: **“SIMULATED FIXTURE RESULTS — NOT CLAUDE PERFORMANCE.”** The previously exported Echo run recorded 5/5 fixture test passes and 11/11 assertion passes, with no test errors. These results show the fixture pipeline and text checks working, not model reliability.

Keep automated and human conclusions visibly separate. TC02, TC04 and TC05 require later human review of genuine responses. TC03's exact subtraction pattern may fail a correct answer written in another format; do not alter the assertion or a saved result to change its outcome.

## 5. State security and evaluation limits

Show [SECURITY_REVIEW.md](SECURITY_REVIEW.md): four underlying dependency advisories remain open; the viewer is not verified as loopback-only; disabled telemetry may still send an opt-out acknowledgment; installation skipped lifecycle scripts. The dashboard and further Promptfoo evaluations are withheld.

Close with the scope limit: the five cases demonstrate basic grounded response and instruction following using synthetic text. They do not test enterprise controls, broader failure modes, or Claude Desktop Enterprise as a whole. Use the discussion to identify customer-specific requirements for a future assessment.
