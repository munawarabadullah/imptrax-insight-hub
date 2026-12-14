# Deterministic Agentic Governance in Capital Markets Infrastructure: Integrating Policy-as-Code Guardrails with Murex MX.3 Access Control and the Four-Stage Maturity Model

**Abstract**  
The proliferation of autonomous Large Language Model (LLM) agents within front-to-back capital markets workflows introduces an acute epistemological and operational paradox: while probabilistic reasoning engines unlock unprecedented analytical velocity across trading, risk, treasury, and post-trade operations, their non-deterministic execution semantics fundamentally violate the regulatory, fiduciary, and systemic-risk invariants required of Systemically Important Financial Institutions (SIFIs). Drawing upon contemporary runtime interception paradigms—exemplified by policy-as-code pre-execution validation frameworks (such as the AWS Greenlight tool-call interception model)—this treatise formulates a rigorous architectural synthesis tailored to the **Murex MX.3** enterprise platform. We formalize a deterministic pre-execution control plane that bridges natural-language regulatory mandates with formal verification, granular Role- and Attribute-Based Access Control (RBAC/ABAC), Segregation of Duties (SoD), and four-eyes authorization protocols native to MX.3. Furthermore, we address the critical "unmediated execution gap"—wherein browser-based or GUI-scraping agents bypass structured API gateways—by establishing an Identity and Access Management (IAM) proxy and state-machine perimeter. Finally, we embed this technical architecture within a **Four-Stage Enterprise Access & Governance Maturity Model**, providing financial institutions with a mathematically grounded, auditable trajectory from manual operational oversight to cryptographically verified, deterministic autonomy.

---

## 1. Introduction: The Epistemological Conflict Between Probabilistic Agency and Capital Markets Determinism

Modern capital markets infrastructure operates under strict regulatory regimes—including the Basel III/IV frameworks, the Digital Operational Resilience Act (DORA), MiFID II, and the Uncleared Margin Rules (UMR). Within these environments, the **Murex MX.3** platform serves as the unified, cross-asset nervous system for trading, hedging, collateral management, risk analytics, and post-trade settlement across sell-side and buy-side institutions. Historically, operational safety within MX.3 has been guaranteed through deterministic state transitions, strict data lineage, and rigorously enforced access boundaries.

The integration of generative AI and autonomous agentic workflows into this ecosystem disrupts traditional control topologies. Classical LLM guardrails rely on *probabilistic* filtering—employing secondary neural networks or semantic classifiers to evaluate prompt inputs and model outputs. In a stochastic regime where an agent achieves $90\%$ or even $99\%$ compliance, the residual tail risk ($1 - p$) represents an unacceptable vector for catastrophic financial loss, unauthorized market exposure, or regulatory breach (e.g., executing an unapproved OTC derivative novation, misallocating triparty collateral, or violating counterparty credit limits).

To reconcile agentic autonomy with institutional fiduciary duty, financial technology architecture must transition from **probabilistic guardrails** to **deterministic policy-as-code interception**. In this paradigm, an autonomous agent is treated not as a trusted principal, but as an untrusted proposer whose intended state mutations (tool calls, API invocations, or workflow transitions) must pass through an invariant, deterministic verification gate prior to execution against the MX.3 core.

---

## 2. Theoretical Architecture: Policy-as-Code Interception in MX.3

### 2.1 Formalizing the Pre-Execution Interception Model

Let $\mathcal{S}$ denote the state space of a financial institution's MX.3 environment, encompassing portfolio positions, collateral inventories, limit structures, and user entitlements. An autonomous agent $\mathcal{A}$, operating over an observation space $\mathcal{O}$, emits a proposed action $a \in \mathcal{T}$ (where $\mathcal{T}$ is the set of exposed MX.3 APIs, MxML exchange workflows, or pricing/booking services) parameterized by payload $\theta$.

Under a probabilistic guardrail model, execution is governed by a stochastic classifier $G_{\text{prob}}(a, \theta) \rightarrow [0, 1]$, yielding non-repeatable boundary conditions under adversarial or edge-case prompt perturbations. Conversely, a deterministic **Rules-as-Code Interception Engine** $\mathcal{E}_{\text{det}}$ evaluates a formal, deterministic predicate function:

$$\Phi: (\mathcal{U}, \mathcal{R}, \mathcal{S}_t, a, \theta) \longrightarrow \{\text{ALLOW}, \text{ESCALATE}_{\text{4-Eyes}}, \text{DENY}\}$$

where:
* $\mathcal{U}$ represents the cryptographic identity of the invoking principal (human-in-the-loop delegate or service account),
* $\mathcal{R}$ denotes the active MX.3 entitlement vector (access rights, trading desk, legal entity, and portfolio scope),
* $\mathcal{S}_t$ represents the real-time transactional and risk state at timestamp $t$ (e.g., intraday Value-at-Risk, credit utilization, or settlement reconciliation status).

Crucially, $\Phi$ satisfies **referential transparency and idempotency**: given identical inputs $(\mathcal{U}, \mathcal{R}, \mathcal{S}_t, a, \theta)$, $\Phi$ produces an identical authorization decision with zero stochastic variance.

### 2.2 The Policy Synthesis and Dual-Model Verification Pipeline

Translating dense financial policy documentation—such as Credit Support Annexes (CSAs), Global Master Repurchase Agreements (GMRAs), internal Risk Appetite Statements, and Murex security policies—into executable code presents a substantial engineering bottleneck. We resolve this via a three-stage **Human-Verified Rule Synthesis Pipeline**:

1. **Automated Rule Extraction & Dual-Model Drafting:** Ingesting unstructured regulatory and internal governance documents, a primary synthesis model translates natural-language mandates into formal policy definitions (e.g., Rego, Cedar, or MX.3 workflow validation scripts). To mitigate hallucination prior to human review, a **secondary, architecturally distinct adversarial review model** audits the synthesized ruleset against formal boundary conditions and historical exception logs, elevating pre-sign-off accuracy from $\approx 90\%$ to $>99\%$.
2. **Cryptographic Human Sign-Off & CI/CD Integration:** No synthesized rule enters the production control plane directly. Domain risk officers, compliance leads, and Murex functional architects review the human-readable diff and formal logic. Upon approval, the ruleset is committed to a version-controlled Continuous Integration / Continuous Delivery (CI/CD) pipeline, establishing an immutable audit trail linking every runtime enforcement decision back to a specific regulatory clause and human approver.
3. **Runtime Pre-Execution Enforcement:** When an agent attempts to invoke an MX.3 service (e.g., `bookTrade`, `releaseCollateral`, `closeReconciliationException`), the interception proxy suspends execution, evaluates $\Phi$, and enforces deterministic routing:
   * **Deterministic Pass ($\text{ALLOW}$):** E.g., a collateral substitution or cash settlement instruction below a defined notional threshold ($\text{Notional} \le \$500,000$), fully matched against external triparty reconciliation records, executes automatically with full telemetry logging.
   * **Deterministic Escalation ($\text{ESCALATE}_{\text{4-Eyes}}$):** E.g., an instruction exceeding materiality thresholds ($\text{Notional} > \$500,000$), breaching soft VaR limits, or exhibiting an instruction-reference mismatch is suspended and routed to a human operational specialist via MX.3's native four-or-more-eyes workflow.

---

## 3. Integrating Murex MX.3 Access Control and Enterprise Governance

A deterministic policy engine is only as robust as the underlying identity, entitlement, and state-integrity guarantees of the target platform. Murex MX.3 provides a deeply granular, multi-dimensional security and governance architecture that must be tightly coupled with the agentic interception layer.

### 3.1 Multi-Dimensional MX.3 Access Control Topology

Unlike monolithic SaaS applications that rely on flat role models, capital markets platforms require fine-grained contextual authorization. Integrating agentic workflows with MX.3 requires mapping the agent's execution context across four orthogonal MX.3 governance axes:

| Governance Dimension | MX.3 Native Mechanism | Agentic Interception Enforcement ($\Phi$) |
| :--- | :--- | :--- |
| **Functional & Menu Entitlements** | Granular RBAC defining access to specific modules (Front Office, Risk, Collateral, Back Office) and GUI/API actions. | Restricts the agent's visible tool schema ($\mathcal{T}_{\text{visible}} \subset \mathcal{T}$) at runtime; agents cannot discover or invoke unlicensed or unauthorized MX.3 services. |
| **Data & Portfolio Segregation** | Legal entity, trading desk, book, and portfolio-level access filters (Chinese Walls). | Injects mandatory attribute predicates into every query and booking payload; prevents cross-desk data leakage in Retrieval-Augmented Generation (RAG) contexts. |
| **Transactional & Financial Limits** | Real-time pre-trade credit, market risk (VaR/sensitivities), and notional limit engines. | Queries live MX.3 risk engines during the pre-execution check; dynamically shifts actions from $\text{ALLOW}$ to $\text{ESCALATE}$ if market volatility pushes a trade near limit thresholds. |
| **Four-or-More-Eyes & Audit Lineage** | Native dual-control validation workflows and immutable audit logs on sensitive static/transactional data changes. | Binds the agent's identity to the *Maker* role while cryptographically prohibiting the agent from self-approving as *Checker*, enforcing human-in-the-loop sign-off. |

### 3.2 Solving the "Unmediated Execution Gap" (Browser & GUI Agents)

A critical vulnerability identified in contemporary agentic architectures is the **Unmediated Execution Gap**: when an enterprise deploys "computer-use" or browser-based agents that interact with applications via Document Object Model (DOM) manipulation, screen scraping, or synthetic mouse clicks rather than structured API calls. Because no formal tool call is emitted, traditional API-level guardrails are completely bypassed ("No tool call, no check").

In an MX.3 environment—where legacy thick clients, web front-ends, and external clearing portals coexist—permitting unmediated GUI automation poses severe operational risk. To eliminate this gap, financial institutions must enforce a **Zero-Trust Perimeter & Identity Gateway Architecture**:

1. **Prohibition of Unmediated GUI Agency:** Autonomous agents are architecturally barred from direct interactive access to MX.3 user interfaces. All agentic interactions must traverse a standardized **Model Context Protocol (MCP) / API Gateway** backed by MxML Exchange and MX.3 REST/gRPC interfaces.
2. **IAM-Style Session Brokering & Ephemeral Credentials:** Where legacy browser-based portals must be traversed (e.g., external custodian or market-data interfaces), interactions are mediated through an identity-aware proxy enforcing Identity and Access Management (IAM) session policies. Every DOM mutation or HTTP request is intercepted at the network/proxy layer, mapped to a canonical action schema, and evaluated against $\Phi$ before packets reach the application server.
3. **Independent Evidence Verification:** Before an agent can transition a workflow state in MX.3 (such as closing a collateral margin dispute or clearing a settlement break), the interception layer cross-verifies the action against an independent source of truth (e.g., SWIFT messages, triparty agent feeds, or general ledger reconciliations). A superficial status flag cannot override a cryptographic mismatch in underlying settlement evidence.

---

## 4. The Four-Stage Enterprise Access & Governance Maturity Model

To operationalize this architecture without disrupting mission-critical trading and post-trade operations, financial institutions require a structured evolutionary roadmap. We present a **Four-Stage Access & Governance Maturity Model** specifically calibrated for Murex MX.3 deployments and agentic integration.

```
[Stage 1: Manual & Siloed] ──> [Stage 2: Standardized RBAC] ──> [Stage 3: Policy-as-Code & CI/CD] ──> [Stage 4: Autonomous Zero-Trust]
   Ad-hoc provisioning;           Centralized IAM/SSO;           Deterministic interception;           Dynamic risk-aware ABAC;
   Probabilistic prompts;         Static role matrices;          Dual-model rule drafting;             Cryptographic provenance;
   High audit latency.            Manual 4-eyes queues.          Automated low-risk STP.               Continuous formal verification.
```

### Stage 1: Fragmented & Manual Governance (Ad-Hoc Control)
* **Access & Identity Posture:** User and service-account provisioning within MX.3 is largely manual, relying on bespoke operational runbooks, spreadsheet-based entitlement reviews, and periodic access recertifications. Offboarding dependencies create latent privilege creep.
* **Agentic & Automation Topology:** AI adoption is restricted to isolated, read-only analytical copilots. Guardrails rely entirely on system-prompt engineering and probabilistic LLM filters.
* **Risk & Audit Profile:** High operational overhead, significant audit latency, and total reliance on human vigilance to prevent unauthorized data exposure or erroneous trade booking.

### Stage 2: Standardized Role-Based Access & Perimeterization (Foundational Control)
* **Access & Identity Posture:** Enterprise Identity Providers (IdPs) are integrated with MX.3 via Single Sign-On (SSO). Coarse-grained Role-Based Access Control (RBAC) maps organizational functions (e.g., *Rates Trader*, *Collateral Operations Analyst*) to standardized MX.3 profiles.
* **Agentic & Automation Topology:** Agents are assigned dedicated non-human identities (NHIs) with strict read-only API scopes. The "Unmediated Execution Gap" is closed by banning screen-scraping agents and routing all integrations through governed API gateways.
* **Risk & Audit Profile:** Elimination of unauthorized UI bypasses and clear attribution of agent queries, though write-capable workflows remain $100\%$ human-executed, limiting Straight-Through Processing (STP) gains.

### Stage 3: Deterministic Policy-as-Code & Co-Signed Autonomy (Managed Control)
* **Access & Identity Posture:** Fine-grained Attribute-Based Access Control (ABAC) combines static MX.3 roles with dynamic contextual attributes (legal entity, asset class, notional thresholds, and market hours).
* **Agentic & Automation Topology:** The full **Deterministic Interception Engine ($\Phi$)** is deployed in front of MX.3 transactional APIs. Business and regulatory rules are drafted via dual-model synthesis, approved by risk officers, and deployed via CI/CD. Low-risk, fully reconciled operational actions (e.g., standard collateral substitutions below threshold, routine exception closures) execute autonomously ($\text{ALLOW}$), while complex or high-value actions route deterministically to human checkers ($\text{ESCALATE}_{\text{4-Eyes}}$).
* **Risk & Audit Profile:** Dramatic reduction in operational toil and false-positive escalations, backed by deterministic, repeatable enforcement and full CI/CD traceability for regulatory audits.

### Stage 4: Adaptive, Risk-Aware Zero-Trust Autonomy (Optimized Control)
* **Access & Identity Posture:** Continuous, real-time entitlement evaluation integrated with MX.3's intraday risk, liquidity, and PnL engines. Ephemeral, just-in-time (JIT) privileges are minted per transaction and revoked immediately upon execution.
* **Agentic & Automation Topology:** Multi-agent orchestrations operate across front-to-back MX.3 workflows under formal mathematical verification. Policy-as-code rules dynamically adapt to systemic stress regimes (e.g., automatically tightening notional thresholds or requiring human sign-off across all desks during central bank rate announcements or liquidity crunches). Every state transition generates a cryptographically signed provenance bundle linking the prompt, reasoning trace, policy version, MX.3 state snapshot, and authorization outcome.
* **Risk & Audit Profile:** Provable regulatory compliance (DORA, Basel, UMR), near-zero latency STP for compliant flow, and institutional resilience against both model drift and adversarial manipulation.

---

## 5. Strategic Value Proposition for Financial Services Institutions

By synthesizing deterministic policy-as-code interception with Murex MX.3's enterprise governance fabric and the Four-Stage Maturity Model, financial institutions achieve three transformative outcomes:

1. **Regulatory Defensibility by Design:** Supervisors do not accept probabilistic assurances ("the model is right $99\%$ of the time") for capital adequacy, collateral segregation, or market conduct. Deterministic pre-execution rules-as-code translate regulatory obligations into invariant mathematical gates, satisfying internal model risk management (SR 11-7) and external supervisory scrutiny.
2. **Safe Acceleration of Straight-Through Processing (STP):** Rather than blocking AI adoption due to tail-risk fears, institutions can safely delegate high-volume, deterministic post-trade, collateral, and treasury operations to autonomous agents—knowing that any deviation from reconciled state or risk thresholds automatically triggers MX.3's native four-eyes human escalation.
3. **Unified Front-to-Back Architectural Integrity:** Leveraging MX.3's single source of truth across asset classes eliminates the fragmented policy enforcement that plagues multi-vendor architectures. One unified interception control plane governs trading, risk, collateral, and settlement simultaneously, reducing Total Cost of Ownership (TCO) while elevating institutional operational resilience.

---

## 6. Conclusion

The integration of autonomous agents into capital markets represents a paradigm shift comparable to the electronification of trading floors. However, true institutional autonomy cannot be built on stochastic guardrails alone. By pairing **deterministic, pre-execution policy-as-code interception** with **Murex MX.3's granular access control, four-eyes workflows, and real-time risk engines**—and governing the transition through a disciplined **Four-Stage Maturity Model**—financial institutions can capture the exponential efficiency of agentic AI without compromising the deterministic rigor upon which global financial stability depends.