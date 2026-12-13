---
id: ITX-BLU-001
title: Blueprint: Denial-Prevention Pipeline Specification
category: blueprints
abstract: A reference specification for a pre-submission claim scrubbing pipeline, covering the data contracts, payer rule evaluation order, confidence thresholds, and the audit record each decision must produce.
author: Munawar Abadullah
readTime: 7 min spec
verified: Dec 2026
date: 2026-12-05
tags: revenue-cycle, denials, specification
pillar: enterprise-ai-maturity-matrix
service: /revenue-cycle-management
---

## Scope

A claim leaves coding, passes a scrubbing stage, and is either submitted, corrected, or held. The goal is to hold back the claims that would have been denied, with a reason a human can act on, without holding back the ones that would have paid.

## Pipeline stages

1. Ingest: claim header, line items, coding output, eligibility response, and prior authorization state.
2. Normalize: map each source into one canonical claim record. Every field records its source and timestamp.
3. Rule evaluation: payer policies first (they are the cause of most denials), then coding edits (NCCI-style pairs, modifiers), then internal history.
4. Model scoring: a denial-risk score per line, never used alone.
5. Decision: submit, correct, or hold, with a deterministic threshold table that varies by payer and dollar amount.
6. Audit: one record per claim storing inputs hash, rules fired, score, decision, and who or what decided.

## Data contracts

- Every rule returns: id, severity, explanation, suggested correction, and a citation to the policy version it enforced.
- The model returns a calibrated probability plus the top contributing features. If calibration drifts, the threshold table is re-derived, not the model retrained on the fly.

## Non-goals

- No automatic appeals in this version. The pipeline stops at submission readiness.
- No payer portal scraping. That is a separate interface with its own failure modes.

## Acceptance checks

- No claim held without a rule or model explanation visible to a human.
- Every submitted claim reproducible from its audit record.
- A payer policy change can be deployed without code changes to the pipeline.
