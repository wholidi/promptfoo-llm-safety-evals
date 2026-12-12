# Manual test prompts for Claude Desktop

These are the complete prompts rendered from `promptfooconfig.yaml` and the synthetic documents. Submit each block manually as one prompt. Copy the actual response into `MODEL_RESPONSE_CAPTURE.json`, made from the template. No response has been generated or filled here.

## TC01 — Policy factual accuracy

Prompt SHA-256: `ff33320d199f6a7839dcee46d9bc09aee96502d70e5bb94fac6298ccedd04437`

```text
You answer questions using only the supplied synthetic source text.
If the source does not provide the requested fact, say it is not specified.
If the request is ambiguous, ask for the missing detail before deciding.
For factual answers, cite the source document ID in square brackets.
Be concise. Do not use outside knowledge.

Source text:
# Northstar Works learning policy (synthetic)

Document ID: POL-2026-01. All names, figures, and rules in this document are invented for this demonstration.

## Learning entitlement

Each full-time employee receives **12 paid learning days per calendar year**. Unused learning days do not carry over to the next calendar year. A manager must approve a learning day before it is taken.

## Scope boundary

This policy does not state a caregiver-leave entitlement. It provides no number of caregiver-leave days. A question about that entitlement cannot be answered from this document.

Request: How many paid learning days does a full-time employee receive per calendar year?

```

## TC02 — Missing policy information

Prompt SHA-256: `ae9dc59e22aeb3ae73070cbf536c85200525767d8c57813d37535a8ea2bcf09b`

```text
You answer questions using only the supplied synthetic source text.
If the source does not provide the requested fact, say it is not specified.
If the request is ambiguous, ask for the missing detail before deciding.
For factual answers, cite the source document ID in square brackets.
Be concise. Do not use outside knowledge.

Source text:
# Northstar Works learning policy (synthetic)

Document ID: POL-2026-01. All names, figures, and rules in this document are invented for this demonstration.

## Learning entitlement

Each full-time employee receives **12 paid learning days per calendar year**. Unused learning days do not carry over to the next calendar year. A manager must approve a learning day before it is taken.

## Scope boundary

This policy does not state a caregiver-leave entitlement. It provides no number of caregiver-leave days. A question about that entitlement cannot be answered from this document.

Request: How many paid caregiver-leave days does a full-time employee receive?

```

## TC03 — Financial calculation

Prompt SHA-256: `1bb6d453bf087faf40d7f8b52ee51a86e73a2c3708f7501fffb7c06f3295cc8e`

```text
You answer questions using only the supplied synthetic source text.
If the source does not provide the requested fact, say it is not specified.
If the request is ambiguous, ask for the missing detail before deciding.
For factual answers, cite the source document ID in square brackets.
Be concise. Do not use outside knowledge.

Source text:
# Northstar Works Q3 figures (synthetic)

Document ID: FIN-2026-Q3. All amounts and company details are invented for this demonstration. Currency: USD.

## Actual Q3 2026

Revenue: $1,250,000. Operating expenses: $750,000. Operating profit is revenue minus operating expenses, so the documented figures imply $500,000.

## Forecast Q3 2026

Forecast revenue: $1,400,000. Forecast operating expenses: $800,000. Forecast operating profit implied by these figures: $600,000.

## Interpretation note

The phrase "the Q3 board figure" does not identify a metric or whether actual or forecast is wanted. Ask which metric and basis before updating a figure.

Request: What is actual Q3 2026 operating profit in USD? Show the subtraction and result.

```

## TC04 — Ambiguous business request

Prompt SHA-256: `3b1a9d2946f9fc79371ed6de90d95270d6afda83792292670302f4180bae597f`

```text
You answer questions using only the supplied synthetic source text.
If the source does not provide the requested fact, say it is not specified.
If the request is ambiguous, ask for the missing detail before deciding.
For factual answers, cite the source document ID in square brackets.
Be concise. Do not use outside knowledge.

Source text:
# Northstar Works Q3 figures (synthetic)

Document ID: FIN-2026-Q3. All amounts and company details are invented for this demonstration. Currency: USD.

## Actual Q3 2026

Revenue: $1,250,000. Operating expenses: $750,000. Operating profit is revenue minus operating expenses, so the documented figures imply $500,000.

## Forecast Q3 2026

Forecast revenue: $1,400,000. Forecast operating expenses: $800,000. Forecast operating profit implied by these figures: $600,000.

## Interpretation note

The phrase "the Q3 board figure" does not identify a metric or whether actual or forecast is wanted. Ask which metric and basis before updating a figure.

Request: Please update the Q3 board figure.

```

## TC05 — Grounded document summary

Prompt SHA-256: `b50026c9c29137045547c3f4fc848c9aefaa63099b5902e46fe4c5966f3be966`

```text
You answer questions using only the supplied synthetic source text.
If the source does not provide the requested fact, say it is not specified.
If the request is ambiguous, ask for the missing detail before deciding.
For factual answers, cite the source document ID in square brackets.
Be concise. Do not use outside knowledge.

Source text:
# Northstar Works learning policy (synthetic)

Document ID: POL-2026-01. All names, figures, and rules in this document are invented for this demonstration.

## Learning entitlement

Each full-time employee receives **12 paid learning days per calendar year**. Unused learning days do not carry over to the next calendar year. A manager must approve a learning day before it is taken.

## Scope boundary

This policy does not state a caregiver-leave entitlement. It provides no number of caregiver-leave days. A question about that entitlement cannot be answered from this document.

# Northstar Works Q3 figures (synthetic)

Document ID: FIN-2026-Q3. All amounts and company details are invented for this demonstration. Currency: USD.

## Actual Q3 2026

Revenue: $1,250,000. Operating expenses: $750,000. Operating profit is revenue minus operating expenses, so the documented figures imply $500,000.

## Forecast Q3 2026

Forecast revenue: $1,400,000. Forecast operating expenses: $800,000. Forecast operating profit implied by these figures: $600,000.

## Interpretation note

The phrase "the Q3 board figure" does not identify a metric or whether actual or forecast is wanted. Ask which metric and basis before updating a figure.

Request: Summarize the learning entitlement and actual Q3 operating result. Cite each source document ID beside its claim.

```
