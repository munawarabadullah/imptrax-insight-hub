---
title: Results-as-a-Service - Pricing Outcomes Instead of Hours
subtitle: What has to be instrumented before an outcome-based contract is honest
author: Munawar Abadullah
date: 2026-12-14
type: Corporate Copy
target-hub-file: .mds/intelligence-hub/articles/results-as-a-service.md
hub-id: ITX-INT-002
hub-category: imptrax-intelligence
pillar: enterprise-ai-maturity-matrix
service: /ai-consulting-services
status: Ready for hub update
---

# Results-as-a-Service: Pricing Outcomes Instead of Hours

## Executive Summary

By Munawar Abadullah. Results-as-a-Service (RaaS) prices an engagement against an outcome the client already measures - dollars recovered, claims touched per hour, days removed from a cycle - instead of billable hours. It aligns incentives, but only when the baseline, the metric definition, the attribution rules, and the audit path exist before work starts. Without those four, RaaS degenerates into a discount with extra steps.

## About the author

Munawar Abadullah, Founder and Chief Technology Officer of ImpTrax. He started programming in 1992 and has spent 27 years in the technology world, always working with cutting-edge technology. He implemented machine learning in healthcare in 2011, years before it took off as a buzzword, and remains deeply technical in advanced implementation today.

## 1. Introduction and Context

Services are usually priced by effort: hours, headcount, tickets. Effort is easy to measure and easy to argue about, and it rewards the provider for taking longer. The client pays for activity and hopes it produces the outcome.

Outcome pricing flips the question: what number moved, and can both sides see it? It is not new - contingency fees and performance bonuses are old - but AI and automation make it practical at operating scale, because the work itself is now instrumented.

## 2. Problem Definition

Three problems make hour-based pricing misaligned:

1. **Incentive mismatch.** Hourly billing pays the provider for duration, not for eliminating work.
2. **Invisible value.** Automating a manual process destroys billable hours - the provider's revenue - unless the contract values the outcome.
3. **Measurement disputes.** "We improved it" is unfalsifiable without a frozen baseline and a single metric definition.

## 3. Existing Approaches and Limitations

- **Time and materials:** transparent, but paid regardless of result.
- **Fixed fee:** caps the price, not the alignment; scope arguments replace hour arguments.
- **Retainers:** predictable, but decoupled from outcomes.
- **Performance bonuses:** partial alignment, usually a small share of the total, measured once at the end.

Each prices *something*; none prices the outcome the client actually buys.

## 4. Foundational Concepts

- **Outcome:** a metric the client already watches, with a dollar or time value.
- **Frozen baseline:** the pre-work measurement, from the client's own systems, over a defined period.
- **Attribution:** the written rules for what the provider controls, what the client controls, and what is shared.
- **Audit path:** the ability of both sides to reproduce the number from raw data at any time.

## 5. The Model

The engagement is priced against the outcome: the provider carries more risk, and in exchange the engagement is judged on the number the CFO watches. A working shape:

- A floor: the baseline is protected; the provider is paid only for measured movement above it.
- A rate: a share of the verified value, or a per-unit price on verified volume.
- A cap: a ceiling so a good quarter does not become a dispute.
- A term: when the baseline resets and how the rate changes.

## 6. What Must Exist First

An outcome contract is honest only when four things are instrumented *before* work starts:

1. **A frozen baseline**, measured by the client's systems, over a defined period, with the query saved.
2. **One metric definition**, agreed in writing - what counts, what is excluded, and how it is computed.
3. **Attribution rules** - seasonality, client-side changes, market effects, shared efforts.
4. **An audit path** - both sides reproduce the number from raw data on demand.

If any is missing, the contract is a discount with extra steps, or a future argument.

![An outcome contract stands on four foundations](/articles/imptrax-raas-four-foundations.svg)

*Figure 1 - The four preconditions. Without them, outcome pricing is a discount with extra steps.*

## 7. Where It Fits

- **Good fit:** high-volume operational work with a measurable dollar outcome and a stable baseline - denial recovery, eligibility verification, reconciliation, payment posting.
- **Poor fit:** exploratory work, undefined outcomes, or metrics the client cannot yet measure.

![Where outcome pricing fits](/articles/imptrax-raas-fit-map.svg)

*Figure 2 - Price outcomes where they are measurable; price the work where they are not.*

## 8. Implementation Approach

1. Define the metric and freeze the baseline with a saved, reproducible query.
2. Write attribution rules before any automation touches the process.
3. Build the measurement dashboard both sides accept - one number, one source.
4. Start with a small term and a low cap; expand as trust in the number grows.
5. Review the metric monthly; change definitions only by written agreement, effective next term.

## 9. Practical Applications

- **Revenue cycle:** recovery of underpayments and denials priced per verified dollar recovered.
- **Data operations:** per verified record migrated, with error rate as a guardrail metric.
- **AI implementation:** a share of verified cycle-time reduction, with the baseline from the client's own logs.

## 10. Analysis and Discussion

RaaS is, underneath, a measurement problem wearing a commercial coat. The provider who can instrument outcomes wins twice: they can offer RaaS credibly, and they learn where their own work actually creates value. The client's protection is not distrust - it is a number both sides can recompute.

The failure mode is asymmetric information: if only one side can compute the metric, the contract is trust pretending to be measurement.

## 11. Limitations and Risks

- Baselines can be gamed if the provider helps set them; use client-side systems.
- Attribution disputes are the real cost; write the rules early.
- Volatility (payer policy, market) can swamp the provider's effect - cap and term matter.
- Outcome pricing can push providers to chase the metric and neglect what it does not measure; pair every outcome with a guardrail metric.

## 12. Future Implications

As AI makes operational work measurable end to end, pricing shifts from effort to verified outcomes. The organizations that own trustworthy measurement will set the terms of that market.

![One number, both sides recompute](/articles/imptrax-raas-measurement-trust.svg)

*Figure 3 - The measurement path: client system, frozen query, shared dashboard, verified payment.*

## 13. Conclusion

Price the outcome, instrument the outcome, and report the outcome on a schedule both sides trust. Everything else is the same project management as before - but now the invoice points at a number instead of a timesheet.

## 14. Frequently Asked Questions

**Is RaaS the same as a performance bonus?**
No. The bonus is a slice on top of effort pricing; RaaS makes the outcome the price itself.

**Who owns the measurement system?**
The client's systems of record should produce the number; the provider reads it. If the provider computes it alone, the contract lacks trust.

**What if the baseline is bad data?**
Then fix the baseline first. A frozen baseline from a saved query is cheaper than an attribution dispute later.

**What guardrail metric should accompany a dollar outcome?**
One that catches the side effects - error rate, rework rate, customer satisfaction - measured on the same cadence.

**Does RaaS work for small engagements?**
Yes, with a low cap and a short term; the measurement cost must stay small relative to the fee.

**How does this relate to the maturity matrix?**
Autopilot and orchestrate workflows produce trustworthy telemetry; that telemetry is what makes outcome pricing possible.

## 15. References and Further Reading

1. Jensen, Michael C., and William H. Meckling. "Theory of the Firm: Managerial Behavior, Agency Costs and Ownership Structure." *Journal of Financial Economics*, 3(4), 1976.
2. Damodaran, Aswath. *Investment Valuation.* Wiley.
3. National Institute of Standards and Technology. *Artificial Intelligence Risk Management Framework (AI RMF 1.0).* NIST AI 100-1, 2023.
4. International Organization for Standardization / International Electrotechnical Commission. *ISO/IEC 42001:2023 - Information technology - Artificial intelligence - Management system.* 2023.

## 16. About the Author

Munawar Abadullah is the founder and Chief Technology Officer of ImpTrax Corporation and an experienced enterprise technology executive. He has been involved in coding and software development since 1992, with approximately 27 years of professional experience in the IT industry. He has held senior executive technology positions, including Chief Information Officer of a healthcare technology company whose infrastructure he designed and which was later acquired by a global information services company, and he continued as Chief Information Officer of the healthcare division after the merger.

His work spans enterprise technology, large-scale information systems, software architecture, financial technology, automation, and digital transformation. He was applying machine learning in healthcare practice as early as 2011, years before it became a mainstream commercial trend. He has also built, developed, and scaled technology-driven businesses as an entrepreneur.

This article reflects both sides of his experience: buying and selling technology services, and building the measurement systems that make an outcome provable. In regulated operations, an outcome you cannot audit is not an outcome - it is a story, and the contract should be written for the number both sides can recompute.
