---
id: ITX-HLT-001
title: Where Revenue Cycle Dollars Actually Leak
category: healthcare-intelligence
abstract: Hospitals lose reimbursable revenue in four predictable places: eligibility, coding and grouping, denial handling, and the gap between posted payments and contracted rates. Each leak has a different fix.
author: Munawar Abadullah
readTime: 6 min spec
verified: Dec 2026
date: 2026-12-03
tags: revenue-cycle, icd-10, drg
pillar: enterprise-ai-maturity-matrix
service: /revenue-cycle-management
---

## The four leaks

1. Eligibility and benefits. Claims denied because coverage was inactive or a benefit was exhausted at the time of service. Prevented before the encounter, not after the denial.
2. Coding and grouping. The documentation supports a diagnosis or procedure that the coded record does not capture, so the DRG groups lower than the care delivered. The fix is clinical documentation integrity, not a faster coder.
3. Denials. A denial is rare the first time and expensive the second. The measurable leak is the share of denials never reworked, and the share of reworked denials that miss the appeal window.
4. Underpayment. Posted payments that do not match the contracted rate, silently. Nobody appeals a payment that looks normal.

## What to measure first

For each leak, the workable metric is dollars recoverable per unit of effort, not count of issues. A thousand small eligibility failures matter less than thirty large underpayments.

## Where automation fits

- Eligibility: verify before the encounter and re-check on status change.
- Coding: flag records whose documentation does not support the coded severity, for human review.
- Denials: classify, route, and deadline-track every denial, and appeal the ones above a dollar threshold.
- Underpayment: re-price every posted payment against the contract.

Automation does not decide clinical questions. It makes sure no dollar disappears without a record saying why.
