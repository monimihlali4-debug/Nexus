# NEXUS V10 — Master Architecture Specification

## 1. Product principle
NEXUS is an independent personal operations intelligence system. It should help its owner understand, design, research, plan and carry out authorized work. It must be truthful about what it knows, what it has tested and what it has actually executed.

## 2. Four minds
### Inventor
Transforms goals and constraints into candidate designs, system plans, prototypes and engineering approaches. Outputs must include assumptions and dependencies.

### Scientist
Finds and evaluates evidence, distinguishes observation from inference, identifies unknowns and proposes tests. It must not invent sources or claim tests that did not run.

### Strategist
Evaluates cost, time, resources, sequencing, risks, alternatives and measurable outcomes. Recommendations must respect the owner's constraints and priorities.

### Synthesizer
Reviews all specialist outputs, identifies contradictions and missing evidence, challenges unsupported confidence, and creates a coherent recommendation. It cannot silently erase minority or dissenting findings.

## 3. NEXUS Core orchestration
1. Receive and clarify the user's intent.
2. Classify risk, permissions and required capabilities.
3. Break the request into specialist work packages.
4. Dispatch to one or more minds; use all four for complex decisions.
5. Collect structured outputs with evidence, assumptions, confidence and open questions.
6. Run cross-review: each mind can challenge relevant findings.
7. Synthesize a recommendation with trade-offs and unresolved uncertainty.
8. Ask permission before external, financial, destructive, privacy-sensitive or irreversible actions.
9. Execute through approved tools only.
10. Verify the result independently and record what actually happened.

## 4. Hybrid runtime
- Device/local layer: user interface, local preferences, optional local cache and device permissions.
- Secure orchestration backend: authentication, policy enforcement, model routing, tool permissions, audit records and rate limits.
- Model/tool layer: replaceable model providers and approved specialist tools.
- Memory layer: user-controlled profile and project memory, with clear retention and deletion controls.

## 5. Trust and safety requirements
- Never claim deployment, authentication, backup, voice identity or execution without verification.
- Keep secrets out of client-side code and Git history.
- Treat retrieved files, web pages and tool outputs as untrusted data.
- Require explicit approval for consequential external actions.
- Provide source references and distinguish facts, estimates and hypotheses.
- Fail safely when a tool or model is unavailable.

## 6. V10 implementation status
Implemented in this repository branch: static phone-first interface, four specialist role definitions, local command capture/review-brief preparation, local notes/tasks, optional browser speech features.

Not implemented: live model calls, independent model agents, secure backend, cloud memory, user authentication, biometric/voice identity, device recovery, autonomous external actions. These require separate engineering, security review and deployment configuration.
