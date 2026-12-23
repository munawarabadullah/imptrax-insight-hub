---
id: ITX-ARCH-003
title: Beyond the Model: Engineering Trust into AI Software Development
category: imptrax-architecture
abstract: Dependable AI software engineering needs semantic code context, runtime governance, independent verification and evidence - not just a stronger model. An architecture for making smaller and open-weight models trustworthy.
author: Munawar Abadullah
readTime: 12 min read
verified: Dec 2026
date: 2026-12-23
tags: architecture, guardrails, verification, mcp, model-agnostic
pillar: enterprise-ai-maturity-matrix
service: /ai-development-services
heroEyebrow: An engineering perspective · December 2026
heroTitle: Beyond the Model
heroDeck: Why dependable AI software engineering requires semantic context, runtime governance, independent verification and evidence - regardless of which model is doing the work.
---

I have spent much of my career around enterprise software, technology architecture and the practical consequences of systems that work in demonstrations but fail at the boundary between components. My current work with coding agents has brought an old lesson into sharper focus: intelligence is valuable, but dependable execution is an engineered property.

Over the past several weeks, I have been exploring how two independent open-source projects can inform a complementary architecture for coding agents. One brings semantic understanding of a codebase. The other brings runtime discipline: profiles, behavioral guardrails, workflow gates and telemetry. My effort is to combine those ideas into a model-independent layer that can help smaller, lower-cost models produce more dependable engineering outcomes.

This is not a claim that I have solved autonomous software engineering. It is a description of the architecture I am developing, what I learned while testing it, and why I believe the industry should treat governance and verification as first-class infrastructure.

> **The central proposition:** do not ask a model to be trustworthy. Build a system that makes its work observable, constrained, testable and accountable.

## Two projects, two different engineering problems

### Serena: give the agent better understanding of the code

[Serena, developed by the Oraios AI team and its contributors](https://github.com/oraios/serena), describes itself as an MCP toolkit for coding agents: an "IDE for your agent." Its important contribution is semantic retrieval and editing. Rather than relying exclusively on broad text searches and line-based manipulation, Serena uses language-server capabilities to help an agent locate symbols, inspect references, understand structure and perform language-aware edits.

This is a meaningful improvement to the agent's information interface. A developer does not normally understand a large codebase by reading every file from top to bottom. They navigate definitions, references, call relationships, types and diagnostics. Serena brings more of that workflow to agents through MCP and language-server integrations. Its documented capabilities include symbol lookup, file outlines, references, implementations and refactoring support across a broad range of languages.

I want to acknowledge the work of the Oraios team and the wider Serena contributor community. The project demonstrates how much better an agent's work can become when it receives structured, relevant code context instead of being left to search blindly.

### Pi Modulator: govern how the agent works

The second project is [pi-modulator from PathGuided](https://github.com/PathGuided/pi-modulator), associated with [PathGuided AI Software Institute](https://pathguided.com/) and its founder and principal researcher, [Ryan Mahoney](https://pathguided.com/journal/deepseek-gave-me-the-red-carpet). Its approach is different from Serena's. It is a runtime modulation and workflow-governance layer, not a semantic code-navigation system and not a model-weight modification.

Its documented approach includes model-matched declarative profiles, behavioral guardrails, environment fact sheets, editing and hygiene checks, specification and review gates, and run telemetry. The objective is to influence the process around the model: how it discovers, plans, edits, verifies and reports completion.

Mahoney's published work is useful because it frames model behavior as something that can be measured and modulated at runtime. The profile is external to the model weights. This makes the approach adaptable as model routes and serving behavior change, while also making it possible to inspect which interventions occurred.

Credit matters here: Serena and pi-modulator were built independently, for different purposes, by different teams. I am not claiming authorship of either project, nor that my work is an official integration endorsed by their maintainers. I am building on the architectural ideas they make available.

![Serena semantic code intelligence and pi-modulator runtime governance combine to support a dependable coding agent](/articles/beyond-the-model-complementary-capabilities.svg)

*Figure 1 - Complementary capabilities. Conceptual synthesis: it represents the intended architecture, not a claim that every integration or enforcement mechanism is already implemented.*

## The architecture must extend beyond the model

Combining semantic retrieval with runtime governance is a strong starting point, but it is not enough. A dependable system needs a chain of responsibilities. Each layer should have a defined contract, measurable outputs and a failure state. A layer must never claim that another layer completed work unless it has evidence.

![Nine layers from model intelligence through context, planning, governance, execution, verification, security, observability and learning](/articles/beyond-the-model-nine-layer-architecture.svg)

*Figure 2 - Nine-layer reference architecture (proposed design). The layers are logical responsibilities, not necessarily nine separate services. A small implementation can combine them while preserving their contracts.*

### What each layer is responsible for

| Layer | Responsibility | Evidence of success |
| --- | --- | --- |
| 1. Intelligence | Interpret intent, reason, propose and generate. | Structured outputs and explicit uncertainty. |
| 2. Context & memory | Retrieve the right project facts, symbols, dependencies and prior decisions. | Source-linked context and freshness metadata. |
| 3. Planning & specification | Convert requests into requirements, acceptance criteria and test cases. | Traceable requirement-to-test matrix. |
| 4. Governance & policy | Apply permissions, risk classifications, approval gates and model-specific profiles. | Policy decisions with reasons and audit records. |
| 5. Execution mediation | Route tool calls through a controlled gateway; scope filesystem and process access. | Recorded, attributable actions and enforced boundaries. |
| 6. Independent verification | Run tests, static analysis, builds and invariant checks outside the model's assertions. | Reproducible command output, exit codes and test reports. |
| 7. Security & privacy | Protect credentials, minimize disclosure and isolate risky execution. | Secret scanning, access logs and sandbox policy. |
| 8. Observability & evidence | Record decisions, tool calls, timing, diffs, failures and provenance. | Append-only trace and artifact manifest. |
| 9. Learning & adaptation | Use evaluated outcomes to improve prompts, profiles, routing and policy. | Versioned evaluations and measured regression rates. |

## Why MCP is not the same as enforcement

One of the most instructive parts of my experiment involved the Model Context Protocol (MCP). MCP is a standardized way for an AI application to connect to external tools and context providers. It is an integration protocol. It does not, by itself, guarantee that every native operation performed by the host application passes through an external governance service.

That distinction is fundamental. An MCP server can offer a policy-checking tool, a repository map or a verification command. But if the coding host can independently read files, edit files or execute shell commands without consulting that server, the MCP service is advisory unless the host's execution path is explicitly mediated.

In my testing, I used GPT-6.2 Sol to help design and operate the experiment, and OpenCode as the coding-agent host. I first explored the OpenCode CLI and then tried to isolate the experiment in OpenCode Desktop so that my existing CLI setup would remain untouched. The project configuration, host version, application packaging and MCP discovery behavior did not line up as expected. A local server responding to a separate client was not proof that the Desktop agent had native access to its tools.

This was not a dramatic failure. It was a useful systems lesson: configuration present is not configuration loaded; a process running is not a tool registered; a tool registered is not a tool invoked; and a tool invoked is not proof that the requested operation was enforced.

![Six stages: configured, process started, protocol handshake, tools exposed, tools used, policy enforcement verified](/articles/beyond-the-model-integration-evidence-ladder.svg)

*Figure 3 - The integration evidence ladder (operational states). The ladder prevents a common category error: treating an MCP configuration file or a running server as proof of end-to-end governance.*

## The versioning and integration problem

There was a time when developers spoke about "DLL hell": applications depended on libraries with incompatible versions, conflicting runtime assumptions or fragile installation paths. The modern agent ecosystem has its own version of this problem. It is not exactly the same technical failure, but the analogy is useful.

Today, a working setup may depend on a model alias, a provider route, an agent-host version, a desktop packaging format, a project-level configuration schema, an MCP transport, a plugin lifecycle and a tool capability contract. These components evolve independently. Documentation can describe a newer schema than the binary installed on a particular machine. A CLI and a desktop build can have different discovery behavior. A stable model identifier may route to a changed backend. A tool may be connected but not surfaced to the model.

The pace of development makes this harder. The correct response is not to freeze innovation. It is to make compatibility explicit and observable.

- **Version-aware adapters.** Detect host versions and configuration schemas. Validate before writing. Never assume CLI and Desktop are interchangeable.
- **Capability negotiation.** Ask the host what it supports: observation, guidance, mediation, enforcement, approvals and verification.
- **Fail-closed status.** If tool exposure or policy mediation cannot be proved, report UNVERIFIED rather than SUCCESS.
- **Reproducible diagnostics.** Capture effective config, startup logs, handshake, tool listing, invocation and policy outcome.

## Why this matters for smaller businesses and open models

Frontier models can be highly capable, but access to the best models may carry meaningful costs, usage constraints, data-governance considerations and vendor dependencies. Many small businesses cannot simply place every engineering task on the most expensive model tier. Nor should they have to assume that a premium model eliminates the need for controls.

My interest is in making capable open-weight and lower-cost hosted models more useful in real engineering environments. The goal is not to pretend that every model has equivalent reasoning ability. The goal is to build a surrounding system that reduces avoidable failure: better context, explicit requirements, constrained execution, independent tests, auditable evidence and calibrated model-specific workflows.

There is a limit. Governance cannot create knowledge the model does not have, and verification cannot prove properties that the tests do not cover. A weak model may still misunderstand a requirement or design a poor algorithm. But deterministic controls can prevent certain classes of mistakes, and independent checks can detect many others before work is accepted.

![Reliability is produced by model capability combined with context, governance, execution controls and independent verification](/articles/beyond-the-model-where-reliability-is-created.svg)

*Figure 4 - Where reliability is created. A conceptual model, not a mathematical formula. More controls do not automatically mean more reliability; controls must be correctly designed and evaluated.*

## What I am building: Smart Coder

I have started developing Smart Coder as a model-independent coding-agent governance and repository-intelligence layer. The ambition is to bring together the strongest complementary ideas: semantic navigation inspired by Serena, runtime modulation and workflow discipline inspired by pi-modulator, and a host-adapter architecture that makes the integration boundary explicit.

The design separates logical model identity from provider routing. This matters because a model may be available through different providers or endpoints, and a route change should not silently become a model-identity change. Model profiles should describe capabilities and behavior, not contain credentials. Host adapters should declare what they can actually observe and control. MCP should be treated as a tool interface, not assumed to be an interception mechanism. Writes should require verification, and telemetry should redact sensitive material.

My early prototype has included policy evaluation, model and route identity checks, host capability declarations, a basic LSP transport, symbol extraction, repository mapping, verification command execution and redacted event logging. These are foundations, not a finished product. The first tests validate specific policy and identity behaviors; they do not prove production-grade enforcement or universal host compatibility.

The OpenCode Desktop experiment exposed precisely why this distinction matters. A local server responding to a standalone client did not establish that the desktop agent had loaded the MCP configuration or exposed the tools. I am treating that as an integration gap to solve, not as a successful connection. I also deliberately kept my existing OpenCode CLI installation and configuration out of scope while experimenting with a separate project and desktop environment.

## How to evaluate the result honestly

A credible benchmark must compare the same task, repository state, acceptance criteria and environment across model configurations. It must preserve failed attempts, capture actual tool traces and measure elapsed time from a clearly defined start and stop. Most importantly, it must have an external grader. A model's final statement that "all tests passed" is not the benchmark result; the recorded test execution and independently inspected artifacts are.

1. **Freeze the task and environment.** Version the prompt, repository commit, dependencies, model route, host version and configuration.
2. **Run a baseline.** Execute the task without Smart Coder, preserving all artifacts and traces.
3. **Run the governed configuration.** Use the same model and task with Smart Coder enabled. Verify that its tools are genuinely exposed and invoked.
4. **Grade independently.** Run tests, static checks, security checks and requirement coverage outside the agent's own claims.
5. **Compare quality, time and cost.** Measure defects, regressions, completeness, latency, tokens and total cost. Repeat runs to account for variance.
6. **Publish limitations.** Include failures, environment differences, unsupported operations and any manual intervention.

Only then can we answer whether governance improves outcomes, whether the improvement justifies its latency and cost, and which model families benefit most.

## The principle I want to advance

For years, software engineering has separated design, implementation, testing, security and operations because no single activity can guarantee the quality of the whole system. AI-assisted development should not abandon that discipline simply because code is generated by a model.

A frontier model should be governed. An open-weight model should be governed. A local model, a hosted model, a model routed through an aggregator, and a model embedded in an enterprise product should all operate within explicit boundaries. The controls may be lighter or heavier depending on risk, but the principles should remain consistent.

We should stop treating a confident answer as evidence, a successful tool connection as proof of enforcement, or a green smoke test as proof of correctness. We should build systems that know what they have verified, what they have not verified, and what remains uncertain.

> The future of practical AI engineering will not be determined by model intelligence alone. It will also be determined by the quality of the systems we build around that intelligence.

That is the direction I am pursuing with Smart Coder: not another model, not another wrapper that merely forwards prompts, but an open, model-independent engineering layer designed to make AI-assisted software development more disciplined, transparent and dependable - and more economically accessible to the businesses that need it.

## Credits and further reading

- **Serena - Oraios AI and contributors:** [github.com/oraios/serena](https://github.com/oraios/serena). Semantic retrieval, language-server integration, code editing and refactoring for coding agents.
- **Pi Modulator - PathGuided:** [github.com/PathGuided/pi-modulator](https://github.com/PathGuided/pi-modulator). Runtime modulation, model profiles, guardrails and workflow gates.
- **Ryan Mahoney, PathGuided:** [DeepSeek Gave Me the Red Carpet](https://pathguided.com/journal/deepseek-gave-me-the-red-carpet). Published discussion of model modulation and benchmark methodology.
- **Model Context Protocol:** [modelcontextprotocol.io](https://modelcontextprotocol.io/). Open protocol for connecting AI applications to tools and context providers.
- **Smart Coder:** An independent project under development by Munawar Abadullah. The architecture and implementation status described here reflect the state of the work at the time of writing.

*Disclosure:* GPT-6.2 Sol was used as an AI assistant in researching, structuring and drafting this article, and in supporting the Smart Coder experiment. The article distinguishes documented project capabilities from my proposed architecture and from implementation work that remains incomplete. Repository credits are acknowledgements, not endorsements or claims of affiliation.

## About the author

Munawar Abadullah is the founder and Chief Technology Officer of ImpTrax Corporation and an experienced enterprise technology executive. He has been involved in coding and software development since 1992, with approximately 27 years of professional experience in the IT industry. He has held senior executive technology positions, including Chief Information Officer of a healthcare technology company whose infrastructure he designed and which was later acquired by a global information services company, and he continued as Chief Information Officer of the healthcare division after the merger.

His work spans enterprise technology, large-scale information systems, software architecture, financial technology, automation, and digital transformation. He was applying machine learning in healthcare practice as early as 2011, years before it became a mainstream commercial trend, and he has consistently adopted emerging technologies early.
