---
id: ITX-ARCH-002
title: Multi-Agent Handshakes: Who Owns State When Agents Hand Off Work
category: imptrax-architecture
abstract: When several agents cooperate, the hardest question is not what each agent does but who owns the state between them. A handshake protocol with explicit ownership, idempotency, and rollback is the difference between orchestration and chaos.
author: Munawar Abadullah
readTime: 7 min spec
verified: Dec 2026
date: 2026-11-25
tags: agents, orchestration, state
pillar: enterprise-ai-maturity-matrix
service: /ai-development-services
---

## The failure mode

A pipeline of agents that each "do their part" and pass context along reads well in a diagram. In production, an agent retries after a partial write, a second agent acts on stale context, and nobody can say which version of the truth is current.

## The handshake contract

Every handoff carries:

1. Task envelope: the request, the accepted inputs, and the constraints (budget, deadline, allowed actions).
2. State reference: not a copy of the data, but a pointer to the authoritative record plus a version.
3. Completion receipt: what was done, with idempotency keys for every side effect.
4. Failure record: what was attempted, what is known to have happened, and what must be rolled back.

## Ownership rules

- Exactly one agent owns the task at a time. Ownership transfers only on a completed handshake.
- Side effects are idempotent or reversible. Both, where money is involved.
- The orchestrator owns the ledger of handshakes. Agents own their own work, never the history.

## Testing

Replay any envelope through its agent and get the same outcome. Kill the process mid-handshake and verify the system can resume from the ledger without duplicating work. If it cannot, the handshake is a suggestion, not a protocol.
