---
title: Multi-Agent Handshakes - Who Owns State When Agents Hand Off Work
subtitle: A contract-first protocol for state ownership, proof, and rollback between cooperating agents
author: Munawar Abadullah
date: 2026-12-14
type: Corporate Copy
target-hub-file: .mds/intelligence-hub/articles/multi-agent-handshakes.md
hub-id: ITX-ARCH-002
hub-category: imptrax-architecture
pillar: enterprise-ai-maturity-matrix
service: /ai-development-services
status: Ready for hub update
---

# Multi-Agent Handshakes: Who Owns State When Agents Hand Off Work

## Executive Summary

By Munawar Abadullah. When several agents cooperate, the hardest question is not what each agent does but who owns the state between them. A handshake protocol with explicit ownership, idempotency, proof bundles, and rollback is the difference between orchestration and chaos. This article describes the protocol we use in production agent meshes: four agent archetypes, a four-phase handshake, ownership rules, and the tests that prove a handshake is a protocol and not a suggestion.

## About the author

Munawar Abadullah, Founder and Chief Technology Officer of ImpTrax. He started programming in 1992 and has spent 27 years in the technology world, always working with cutting-edge technology. He implemented machine learning in healthcare in 2011, years before it took off as a buzzword, and still works hands-on in advanced technical implementation - designing stateful, auditable agent systems for regulated healthcare and financial environments.

## 1. Introduction and Context

A pipeline of agents that each "do their part" and pass context along reads well in a diagram. In production, an agent retries after a partial write, a second agent acts on stale context, and nobody can say which version of the truth is current. The failure is rarely a bad model. It is an unowned state transition.

Multi-agent systems need what distributed systems have always needed: a contract for every handoff, one owner at a time, and a record that survives a crash. The handshake is that contract.

## 2. Problem Definition

Three failure patterns dominate:

1. **Split-brain ownership.** Two agents believe they own the task, and both write.
2. **Stale context.** A downstream agent receives a copy of the data, not a reference to the current authoritative record.
3. **Unprovable completion.** An agent says "done" with no evidence, and the failure is discovered later in the system of record.

Each has a deterministic fix: exclusive ownership, state references with versions, and proof bundles verified by an independent party.

## 3. Existing Approaches and Limitations

- **Free-form agent chat** (agents talking to each other in natural language) is flexible but unauditable; drift and repetition are structural, not accidental.
- **Simple queues** give ordering but no proof that the work was done correctly.
- **Single monolithic agents** avoid the handoff problem by avoiding scale - one context, one owner - but cannot cover a cross-department workflow.
- **Workflow engines** (deterministic orchestration) are reliable but rigid; they cannot reason inside a step.

The protocol here keeps the workflow engine's determinism between steps and the agent's reasoning inside a step.

## 4. Foundational Concepts

- **State ownership:** exactly one party is responsible for a task's truth at any moment.
- **Idempotency key:** a unique identifier so a repeated side effect happens once.
- **Proof bundle:** the evidence that a task was done - citations, query hashes, test results.
- **Blast radius:** what a wrong write would damage, and whether it can be undone.
- **Verifier:** an independent checker that did not produce the artifact it judges.
- **Scoped execution contract:** goal, tool allow-list, acceptance criteria, compute/retry ceiling.

## 5. The Handshake Contract

Every handoff carries four elements.

### 5.1 Task envelope

The request, the accepted inputs, and the constraints: budget, deadline, allowed actions, and the tool allow-list.

### 5.2 State reference

Not a copy of the data, but a pointer to the authoritative record plus a version. The receiver re-reads current state; it never trusts a stale snapshot.

### 5.3 Completion receipt

What was done, with an idempotency key for every side effect, so a retry is provably a no-op.

### 5.4 Failure record

What was attempted, what is known to have happened, and what must be rolled back. A failure that is not recorded is a silent corruption.

![The four elements of a handshake contract](/articles/imptrax-handshake-contract.svg)

*Figure 1 - One handoff, four fields. If any field is missing, the receiver cannot safely take ownership.*

## 6. Agent Archetypes and Work Allocation

Four archetypes share the mesh, each with a different tolerance for error:

1. **Meta-orchestrator.** Owns the macro-goal: dependency graph, budgets, global state, and the handshake ledger. It never writes code or prose.
2. **Domain worker agents.** Take ambiguous, multi-step cognitive work inside a scoped contract.
3. **Deterministic execution micro-agents.** Run anything with zero tolerance for math or logic error - ledger entries, signing, schema migrations, exact billing math. A probabilistic model is barred from direct execution here.
4. **Critic and verifier agents.** Sit at every boundary before a write, holding veto power.

Allocation follows three variables: determinism (high → micro-agent), blast radius (high → verifier), and parallelizability (high → orchestrator).

## 7. The Four-Phase Handshake Protocol

### 7.1 Phase 1 - Scoped task dispatch

The orchestrator dispatches an execution contract with the minimum context slice, the tool allow-list, machine-verifiable acceptance criteria, and a hard compute/retry ceiling.

### 7.2 Phase 2 - Execution and deterministic telemetry

The worker calls deterministic micro-agents for extraction and calculation, then returns raw exit codes, typed data, and logs - not a narrative summary.

### 7.3 Phase 3 - Artifact and proof bundle

Before completion is claimed, the worker submits the artifact plus its proof bundle to an independent verifier.

### 7.4 Phase 4 - Remediation loop

The verifier issues one machine token:

- `APPROVE` - signs the transition, unlocks downstream work.
- `PATCH` - fixes minor deterministic errors in place.
- `REJECT_WITH_DIFF` - returns structured diagnostics for targeted correction.
- `DEADLOCK` - after repeated failures, the circuit breaker escalates the exact trace to a human in signoff mode.

![The four-phase handshake protocol](/articles/imptrax-handshake-phases.svg)

*Figure 2 - Dispatch, execute, prove, remediate. State commits only after a verifier token, never on an agent's own claim.*

## 8. Ownership Rules

- Exactly one agent owns the task at a time; ownership transfers only on a completed handshake.
- Side effects are idempotent or reversible - both where money is involved.
- The orchestrator owns the ledger of handshakes; agents own their work, never the history.
- A verifier never verifies its own output.

## 9. Testing the Protocol

Replay any envelope through its agent and get the same outcome. Kill the process mid-handshake and verify the system resumes from the ledger without duplicating work. If it cannot, the handshake is a suggestion, not a protocol.

![The handshake ledger as the single source of state](/articles/imptrax-handshake-ledger.svg)

*Figure 3 - The ledger is the truth. Agents may crash; the record resumes the work exactly once.*

## 10. Practical Applications

- **Healthcare claims:** a worker drafts an appeal, a deterministic micro-agent computes the dollar amounts, and a verifier checks policy citations before the appeal leaves the system.
- **Financial close:** reconciliation steps hand off with proof bundles; no ledger entry commits without a balanced proof.
- **Cross-department automation:** lead qualification hands off to underwriting under one orchestrator, with each boundary gated.

## 11. Limitations and Risks

- The protocol adds latency and engineering cost; it pays for itself where errors are expensive.
- A verifier can be wrong or degrade; it must be monitored.
- The ledger must be durable and tamper-evident, or the whole guarantee collapses.
- It does not solve unclear business rules; it only makes them explicit.

## 12. Conclusion

Agent reliability is not a model property, it is a protocol property. One owner, one state reference, one proof, one token - and a ledger that survives every crash. That is what lets a mesh of agents act with the determinism of a single well-audited process.

## 13. Frequently Asked Questions

**Is a handshake just a message between agents?**
No. A message is data; a handshake is a transfer of ownership with a proof and an acceptance token.

**Why must the verifier be independent?**
A producer judging its own output reuses its own blind spots. Independence is the point of the check.

**What happens if two agents both think they own a task?**
The ledger is authoritative: an ownership token is issued once, and a second claimant is rejected, not reconciled.

**Do we need this for two agents?**
Yes, if they write to a shared system. The protocol scales down; it is only overhead when no state is shared.

**How is this different from a workflow engine?**
The engine guarantees the order between steps; the handshake guarantees the truth inside a step.

**Can the model itself be the verifier?**
Only as a second, independent instance with criteria it did not generate - and even then, high-stakes commits keep a deterministic check.

## 14. References and Further Reading

1. National Institute of Standards and Technology. *Artificial Intelligence Risk Management Framework (AI RMF 1.0).* NIST AI 100-1, 2023.
2. National Institute of Standards and Technology. *Zero Trust Architecture.* NIST Special Publication 800-207, 2020.
3. International Organization for Standardization / International Electrotechnical Commission. *ISO/IEC 42001:2023 - Information technology - Artificial intelligence - Management system.* 2023.
4. International Organization for Standardization / International Electrotechnical Commission. *ISO/IEC 23894:2023 - Information technology - Artificial intelligence - Guidance on risk management.* 2023.
5. OWASP Foundation. *OWASP Top 10 for Large Language Model Applications.*
6. U.S. Department of Health and Human Services. *HIPAA Privacy Rule and Security Rule.*
7. U.S. Federal Trade Commission. *Fair Credit Reporting Act (FCRA), 15 U.S.C. 1681 et seq.*

## 15. About the Author

Munawar Abadullah is the founder and Chief Technology Officer of ImpTrax Corporation and an experienced enterprise technology executive. He has been involved in coding and software development since 1992, with approximately 27 years of professional experience in the IT industry. He has held senior executive technology positions, including Chief Information Officer of a healthcare technology company whose infrastructure he designed and which was later acquired by a global information services company, and he continued as Chief Information Officer of the healthcare division after the merger.

His work spans enterprise technology, large-scale information systems, software architecture, financial technology, automation, and digital transformation. He was applying machine learning in healthcare practice as early as 2011, years before it became a mainstream commercial trend, and has consistently adopted emerging technologies early. He has also built, developed, and scaled technology-driven businesses as an entrepreneur.

This article comes from that background: designing stateful, auditable systems in regulated environments where a handoff that loses state is not a bug report but a liability. The protocol described here is the practical answer to a question he has had to solve in production - how do many agents cooperate without any of them being able to corrupt the record alone.
