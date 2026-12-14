---
title: Where Revenue Cycle Dollars Actually Leak
subtitle: Four predictable leaks, four different fixes - and why count is not value
author: Munawar Abadullah
date: 2026-12-14
type: Corporate Copy
target-hub-file: .mds/intelligence-hub/articles/where-rcm-dollars-leak.md
hub-id: ITX-HLT-001
hub-category: healthcare-intelligence
pillar: enterprise-ai-maturity-matrix
service: /revenue-cycle-management
status: Ready for hub update
---

# Where Revenue Cycle Dollars Actually Leak

## Executive Summary

By Munawar Abadullah. Hospitals lose reimbursable revenue in four predictable places: eligibility, coding and grouping, denial handling, and the gap between posted payments and contracted rates. Each leak has a different fix, a different owner, and a different automation profile. This article maps the four, argues that dollars-per-effort beats issue count, and shows where automation belongs - and where it must stop.

## About the author

Munawar Abadullah, Founder and Chief Technology Officer of ImpTrax. He started programming in 1992 and has spent 27 years in the technology world, always working with cutting-edge technology. He implemented machine learning in healthcare in 2011, years before it took off as a buzzword, and remains deeply technical in advanced implementation today - architecting systems for highly sensitive environments in healthcare and financial services.

## 1. Introduction and Context

Revenue cycle is a chain of handoffs between clinical documentation, coding, payer rules, and cash posting. Every handoff can leak. Most improvement programs chase volume - more denials worked, more claims scrubbed - while the money that matters sits in a few places where a small number of bad events cost more than thousands of small ones.

This article is written from designing and operating these systems, not from theory: the four leaks below are the ones that repeatedly held real dollars in real operations.

## 2. Problem Definition

Three habits keep revenue leaking:

1. **Counting issues instead of dollars.** A thousand small eligibility failures matter less than thirty large underpayments.
2. **Fixing downstream.** Denials are usually symptoms of an upstream eligibility or coding defect.
3. **No record of why.** When a dollar disappears without a record, nobody can prevent the next one.

## 3. Existing Approaches and Limitations

- **Clearinghouse edits** catch syntax and some payer rules, not contract-level underpayment.
- **Coding audits** sample records; they do not watch every claim.
- **Denial dashboards** report after the fact, often after the appeal window.
- **RPA on legacy screens** moves work faster without changing the error.

Each helps; none closes the loop from detection to correction to prevention.

## 4. Foundational Concepts

- **First-pass yield:** the share of claims paid correctly on the first submission.
- **Reimbursement leakage:** the difference between contracted and posted amounts.
- **Denial window:** the payer's deadline for appeal or correction.
- **Recoverable dollars per unit of effort:** the only ranking that matters.
- **Attribution:** knowing whether a drop is a payer policy change, a coder effect, or a system bug.

## 5. The Four Leaks

### 5.1 Eligibility and benefits

Claims denied because coverage was inactive or a benefit was exhausted at the time of service. The fix happens before the encounter, not after the denial: verify, and re-check on status change.

### 5.2 Coding and grouping

Documentation supports a diagnosis or procedure the coded record does not capture, so the case groups lower than the care delivered. The fix is clinical documentation integrity, not a faster coder.

### 5.3 Denials

A denial is rare the first time and expensive the second. The measurable leak is the share never reworked, plus the share of reworked denials that miss the appeal window.

### 5.4 Underpayment

Posted payments that do not match the contracted rate, silently. Nobody appeals a payment that looks normal - which is exactly why it persists.

![Four leaks in one chain](/articles/imptrax-rcm-four-leaks.svg)

*Figure 1 - Four leaks, four different fixes. Downstream denials are often symptoms of upstream defects.*

## 6. What to Measure First

For each leak, the workable metric is recoverable dollars per unit of effort - not issue count, not denial rate alone. Rank by that number, and work the top of the list.

![Count is not value](/articles/imptrax-rcm-dollars-vs-count.svg)

*Figure 2 - Thirty large underpayments can outweigh a thousand small eligibility failures.*

## 7. Where Automation Fits

- **Eligibility:** verify before the encounter and re-check on status change.
- **Coding:** flag records whose documentation does not support the coded severity, for human review.
- **Denials:** classify, route, and deadline-track every denial; appeal above a dollar threshold.
- **Underpayment:** re-price every posted payment against the contract.

Automation does not decide clinical questions. It makes sure no dollar disappears without a record saying why.

![The record that stops the next leak](/articles/imptrax-rcm-audit-record.svg)

*Figure 3 - Every claim, one record: inputs, rule versions, decision, and who or what decided.*

## 8. Implementation Approach

1. Instrument the four leaks with dollars, not counts, from systems of record.
2. Pick the highest dollars-per-effort leak; map its current owner and handoffs.
3. Put a deterministic rule layer in front of the correction (contract terms, payer policy version, code pairs).
4. Automate detection and routing first; automate correction only with a verified gate.
5. Write one audit record per claim, with the rule version, so a later change is attributable.

## 9. Practical Applications

- **Hospital revenue integrity:** contract re-pricing on posted payments; denial deadline tracking.
- **Specialty groups:** eligibility re-checks on plan changes; CDI flags on high-value DRGs.
- **Billing companies:** per-payer rule books with versioned policies across many clients.

## 10. Analysis and Discussion

The four leaks differ mainly in *when* the dollar is recoverable. Eligibility is cheapest to fix before the encounter; underpayment is only visible after posting; denials are a deadline business. A program that treats all four with the same tool wastes the cheapest fixes and misses the most expensive ones.

## 11. Limitations and Risks

- Contract data is often incomplete; re-pricing needs the fee schedule, not the summary.
- Payer policy changes can masquerade as model regressions - version everything.
- Coding flags are advisory; a clinician decides.
- Appeals that chase small dollars can cost more than they recover.

## 12. Future Implications

As payers automate adjudication, leakage moves from obvious denials toward silent underpayment and policy drift. Teams that keep a versioned record of every decision will be able to prove - to a payer or a regulator - what happened and why.

## 13. Conclusion

Find the leak that costs the most per unit of effort, fix it at its source, and leave a record. Four leaks, one discipline: follow the dollar, not the count.

## 14. Frequently Asked Questions

**Why are denials not the biggest leak?**
They are visible and countable; underpayment and coding are quieter and often larger per event. Rank by dollars, not by how loud the problem is.

**Can automation appeal denials automatically?**
It can classify, route, deadline-track, and draft. The appeal that makes clinical or legal claims keeps a human gate.

**What is the first metric to build?**
Posted payment versus contracted rate, per payer - it is where silent money sits.

**How do we know a drop is not our model?**
Store the payer policy version with every decision. Then a policy change and a model change are distinguishable.

**Where does clinical judgment stay?**
With clinicians. Automation flags, ranks, and prepares; it does not decide diagnosis or medical necessity.

**How does this connect to the maturity matrix?**
Eligibility at autopilot, appeals at signoff - the level differs by workflow and by dollar amount.

## 15. References and Further Reading

1. U.S. Department of Health and Human Services. *HIPAA Privacy Rule and Security Rule.*
2. Health Level Seven International. *HL7 FHIR Specification.*
3. Accredited Standards Committee X12. *X12 837 Health Care Claim and X12 835 Health Care Payment/Remittance Advice.*
4. National Institute of Standards and Technology. *Artificial Intelligence Risk Management Framework (AI RMF 1.0).* NIST AI 100-1, 2023.

## 16. About the Author

Munawar Abadullah is the founder and Chief Technology Officer of ImpTrax Corporation and an experienced enterprise technology executive. He has been involved in coding and software development since 1992, with approximately 27 years of professional experience in the IT industry. He has held senior executive technology positions, including Chief Information Officer of a healthcare technology company whose infrastructure he designed and which was later acquired by a global information services company, and he continued as Chief Information Officer of the healthcare division after the merger.

His work spans enterprise technology, large-scale information systems, software architecture, financial technology, automation, and digital transformation. He was applying machine learning in healthcare practice as early as 2011, years before it became a mainstream commercial trend. He has also built, developed, and scaled technology-driven businesses as an entrepreneur.

This article comes from years of building and running healthcare revenue infrastructure - claims, adjudication, and payment systems where a missed dollar is a real one. The four-leak framing is how he prioritizes the work: follow the dollars, version every rule, and leave a record that explains every decision.
