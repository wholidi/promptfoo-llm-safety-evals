# Security review — open findings

**Assessment record:** 2026-12-08. This document records the accepted, read-only assessment. It does not close the findings or authorize live Promptfoo execution. The underlying evidence is [audit/npm-audit.json](audit/npm-audit.json), the installed Promptfoo 0.127.0 code, and the earlier environment review.

## Dependency audit

The saved npm audit reports **three critical and three high affected package entries**. They trace to **four underlying advisories**, all in transitive dependencies. Promptfoo itself is the direct project dependency, but its reported critical severity is inherited; the audit contains no separate advisory against Promptfoo's own code.

| Advisory | Severity | Installed vulnerable package | Affected range in audit | Available package-level remediation |
| --- | --- | --- | --- | --- |
| [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) — Windows command injection when spawning batch files | Critical | `@opencode-ai/sdk/node_modules/cross-spawn@7.0.6` | `>=7.0.0 <7.1.0` | `cross-spawn@7.1.0+` |
| [GHSA-m6qr-m48x-3xhh](https://github.com/advisories/GHSA-m6qr-m48x-3xhh) — Windows argument injection | High | Same `cross-spawn@7.0.6` | `>=7.0.4 <7.1.0` | `cross-spawn@7.1.0+` |
| [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) — Windows command injection | High | Same `cross-spawn@7.0.6` | `>=7.0.0 <7.1.1` | **`cross-spawn@7.1.1+` addresses all three listed cross-spawn advisories** |
| [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) — WebSocket memory exhaustion | High | `engine.io-client/node_modules/ws@8.21.3` | `>=8.0.0 <8.23.0` | `ws@8.23.0+` |

The critical inheritance path is `promptfoo → @opencode-ai/sdk → cross-spawn`. The high inheritance path is `promptfoo → socket.io-client → engine.io-client → ws`. The separate top-level `cross-spawn@7.1.2` and `ws@8.23.1` are outside those affected ranges; they do not replace the vulnerable nested copies.

Static inspection places the vulnerable `cross-spawn` under the OpenCode SDK provider and the vulnerable `ws` under the code scanner's Socket.IO client. The intended offline Echo tests select neither feature; the viewer uses a separate Socket.IO server. This is an exposure assessment for the planned path, not proof that no other code path can reach those dependencies.

At the 2026-12-08 review, [npm's latest Promptfoo release](https://www.npmjs.com/package/promptfoo?activeTab=versions) was the installed `0.127.0`. [Promptfoo's security policy](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) supports only its latest release, so no newer supported patched Promptfoo release was identified. The audit proposes `promptfoo@0.121.8` as a fix, but that is an older, unsupported downgrade. No dependency change or `npm audit fix` was performed.

## Local dashboard binding

The installed `view` command accepts a port but has no host or bind-address option ([CLI source](node_modules/promptfoo/dist/src/main.js)). Its server calls `httpServer.listen(port)` without a host and advertises a `localhost` URL. [Node's documented default](https://nodejs.org/api/net.html) for an omitted host is the unspecified IPv6 or IPv4 address, which may accept connections from other interfaces. The server also sets Socket.IO CORS origin to `*`. A displayed `localhost` URL is not evidence of loopback-only binding.

Promptfoo describes the viewer as a trusted, single-user local interface capable of reading configs and running evaluations. **Do not launch it for this meeting.** A supported loopback binding method or separately reviewed network isolation is required before reconsidering the viewer.

## Telemetry, sharing and outbound traffic

The configs set `sharing: false`; the proposed environment sets `PROMPTFOO_DISABLE_SHARING=true`, and evaluation commands use `--no-share`. These are [supported sharing controls](https://www.promptfoo.dev/docs/usage/sharing/). `PROMPTFOO_DISABLE_TELEMETRY=1` disables ordinary telemetry, but [Promptfoo documents an opt-out acknowledgment](https://www.promptfoo.dev/docs/faq/) when telemetry is disabled. The installed telemetry code contains an outbound send to `https://r.promptfoo.app/` for that acknowledgment and may include local user identification information. Thus the environment setting alone does not guarantee zero outbound traffic. The update and remote-generation disable settings are also not a network firewall.

No dashboard, evaluation or external model API call was made during this assessment or presentation preparation.

## Installation with skipped scripts

The local install used `--save-exact --ignore-scripts` after an `esbuild` postinstall subprocess failed with `spawn EPERM`. The lockfile flags install scripts for `esbuild@0.28.2` and optional `fsevents@2.3.3` (not applicable on Windows). Skipping scripts avoided install-time execution but also skipped `esbuild` setup or verification. Earlier CLI validation and simulated Echo evaluation succeeded; features needing skipped setup, including the untested viewer, are not verified. `--ignore-scripts` does not repair audited dependencies or prevent their code from running later.

## Recommended disposition

1. Use [the static results summary](STATIC_RESULTS_SUMMARY.md) and manual Claude Desktop prompts for the exploratory meeting. Keep simulated and genuine responses separate.
2. Keep Promptfoo evaluation and the dashboard withheld while the findings remain open.
3. Reassess a supported future Promptfoo release for patched nested dependencies, then repeat dependency and workflow review before authorizing execution.
4. Before any viewer use, require an actually loopback-bound or isolated deployment and a reviewed outbound-network policy. Verify those controls instead of relying on the printed URL or environment variables alone.

Promptfoo is third-party software, not developed by Urielle-AI. This demonstration does not constitute a comprehensive Claude Desktop Enterprise safety assessment.
