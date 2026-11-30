# NEXUS V8.9 — Core Engineering Blueprint

**Status:** Architecture specification (not deployed software)  
**Branch:** nexus-v8.9-foundation  
**Principle:** Hybrid first; progressively independent; owner-controlled; safety-first.

## 1. Product boundary

NEXUS is a personal AI operations system. It is not an autonomous unrestricted agent and it does not gain access to a phone, account, camera, microphone, vehicle, or external service merely because a user asks for it. Every integration must be explicitly configured and permissioned.

The first release is a dependable mobile-friendly assistant interface backed by a secure server. A static GitHub Pages site alone cannot keep API keys secret or run a private AI backend.

## 2. Logical architecture

- **Nexus Core / Orchestrator:** validates requests, selects capabilities, applies policy, and coordinates responses.
- **NexusMind / Reasoning:** task decomposition, planning, uncertainty tracking, and answer synthesis.
- **NexusMemory:** consent-based profile and project memory with inspect, export, correction, and deletion controls.
- **NexusPerception:** text first; optional speech-to-text and text-to-speech later. Camera/image understanding is an explicitly invoked feature.
- **NexusBridge:** adapters for external model providers and approved tools. Provider credentials remain server-side.
- **NexusLearn:** offline evaluation and supervised improvement pipeline; no silent self-modification or training on private conversations without consent.
- **NexusGuard:** authentication, authorization, rate limits, audit events, secret handling, and action confirmation.

## 3. Request lifecycle

1. Authenticate the session.
2. Validate and size-limit the request.
3. Load only the memory scope the user has enabled.
4. Classify intent and risk.
5. Select a local capability or approved model adapter.
6. Generate a response with uncertainty and source/provenance where relevant.
7. Require confirmation before consequential external actions.
8. Record a minimal audit event, subject to retention settings.
9. Return the result to the mobile interface.

## 4. Deployment topology

**Frontend:** static web app hosted on GitHub Pages. It contains no private keys.

**Backend:** separate HTTPS service required for real model calls, authentication, rate limiting, and memory. It can be developed locally or on a free-tier host, subject to that provider's current limits. Do not put provider API keys in HTML, JavaScript, GitHub Pages variables exposed to the browser, or committed files.

**Storage:** begin with a minimal database behind the backend. Store only data needed for enabled features. Encrypt secrets and sensitive data in transit and at rest where supported.

**Model strategy:** use a provider adapter interface so more than one compatible model can be connected. Add small open-weight models only when hardware, licence, and hosting capacity are verified. "Independent" is a long-term engineering goal, not a claim that the first version already owns a foundation model.

## 5. Initial API contract

- `GET /health` — service status only; no secrets.
- `POST /v1/chat` — authenticated user message; returns assistant text, model/provider label, and request ID.
- `GET /v1/memory` — returns the authenticated user's permitted memory summary.
- `POST /v1/memory` — saves an explicitly requested memory item.
- `DELETE /v1/memory/:id` — deletes one owned memory item.
- `POST /v1/actions/preview` — prepares an action without executing it.
- `POST /v1/actions/execute` — executes only after explicit confirmation and authorization.

All endpoints need schema validation, authentication, rate limiting, safe error messages, and tests before public release. The action endpoints are future interfaces until a real integration exists.

## 6. Security rules

- Never commit API keys, passwords, access tokens, private keys, or personal secrets.
- Keep provider keys exclusively on the backend.
- Use HTTPS, secure session cookies where applicable, CSRF protections for cookie-authenticated writes, and least-privilege access.
- Require explicit confirmation for purchases, messages, account changes, device controls, financial operations, and other consequential actions.
- Treat model output and retrieved content as untrusted input.
- Do not claim voice identity verification from ordinary browser speech recognition.
- Do not claim face recognition, device control, persistent background listening, or offline intelligence until implemented and tested.
- Provide logout, session revocation, data export, and deletion paths.

## 7. Delivery phases and acceptance tests

### Phase A — Repository and deployment repair
- Keep production `main` untouched while changes are developed on this branch.
- Replace the malformed Pages workflow with one valid workflow.
- Keep one valid HTML document in the website entry point.
- Verify the GitHub Actions run and the published Pages URL.

**Acceptance:** YAML parses, workflow completes successfully, and the public site loads over HTTPS.

### Phase B — Real backend connection
- Add a small backend with a health endpoint and one model adapter.
- Store credentials as backend secrets only.
- Add request validation, rate limiting, and safe error handling.

**Acceptance:** a real request returns a model-generated answer; missing credentials fail clearly without exposing secrets.

### Phase C — Owner identity and memory
- Add account authentication and owner-controlled memory.
- Keep user identity separate from a display name.
- Add memory view, correction, export, and deletion.

**Acceptance:** unauthenticated requests cannot read or write private memory; one account cannot access another account's data.

### Phase D — Voice and tools
- Add optional user-initiated voice input and spoken responses.
- Add tools individually with permission scopes and confirmation gates.

**Acceptance:** voice is opt-in, actions are previewed, and consequential actions require confirmation.

### Phase E — Research and model independence
- Add retrieval with source tracking and evaluation datasets.
- Evaluate small open-weight models against a defined benchmark before deployment.
- Train or fine-tune only with licensed data and a documented consent process.

**Acceptance:** benchmark results are reproducible; model changes pass regression and safety tests before release.

## 8. Truthful status labels

Use only these labels in the interface:
- **Designed** — documented, not implemented.
- **Built** — code exists.
- **Tested** — automated or manual test passed.
- **Deployed** — running in the target environment.
- **Verified** — independently checked in the live environment.

A glowing interface, saved browser data, or a successful Git commit is not proof of a connected AI engine.

## 9. Immediate next engineering task

Repair the GitHub Pages workflow and consolidate the website entry point on this feature branch. Then verify deployment before adding a backend. Do not merge to `main` until the branch passes review and the live site is checked.
