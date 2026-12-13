---
id: ITX-ARCH-001
title: Deterministic Guardrails Around Non-Deterministic Models
category: imptrax-architecture
abstract: Language models cannot be made to always produce the same answer, so the reliability has to live outside them, in the schemas, validators, and signoff gates that constrain what a model is allowed to do.
author: Munawar Abadullah
readTime: 6 min spec
verified: Dec 2026
date: 2026-12-08
tags: guardrails, architecture, agents
pillar: enterprise-ai-maturity-matrix
service: /ai-development-services
---

## The problem

A model that is right 95 percent of the time is a demo. A system that is right 99.99 percent of the time, and knows when it is not, is a product. The difference is not a better model. It is everything wrapped around it.

## Three layers of guardrail

1. Input contracts. Every request is validated before the model sees it: types, ranges, authorization, and required context. Garbage in is rejected, not interpreted.
2. Output contracts. The model must answer in a schema. Structured output is validated, and invalid output is retried with the validation error, or escalated. Free text never flows directly into a system of record.
3. Action gates. Anything that moves money, changes a record, or contacts a customer passes through a deterministic rule set and, above a threshold, a human signoff.

## Staged autonomy

The same pipeline is run at increasing autonomy:

- Assist: the model drafts, a human does everything else.
- Review: the model proposes an action, a human approves it.
- Signoff: the model executes, a human approves exceptions.
- Orchestrate: the model plans across steps, an orchestrator enforces the gates.

Each stage is a configuration of the gates, not a rewrite.

## What to log

Every gate decision, every retry, every escalation, with the model version and prompt hash. When an audit asks why a claim was denied, the answer is a trace, not a guess.
