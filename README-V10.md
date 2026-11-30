# NEXUS V10 — Four Minds / One Core

NEXUS V10 is the next isolated development line for the personal intelligence project.

## Four specialist minds
1. **Inventor** — engineering, design and creation.
2. **Scientist** — research, evidence and testing.
3. **Strategist** — feasibility, resources, priorities and execution.
4. **Synthesizer** — critique, conflict resolution and integrated recommendations.

**NEXUS Core** is the coordinator. It receives a request, defines the task, dispatches work to the four specialist roles, checks their outputs, resolves disagreement, and presents a final recommendation. Actions with real-world consequences must require the user's authorization.

## Current release scope
- Responsive, phone-first V10 interface.
- Four-mind architecture presented in the UI.
- Local task list and notes using browser storage.
- Optional browser voice input and speech output where supported.
- Honest status indicators: the AI backend, cloud memory, secure authentication and private voice identity are not connected or implemented in this static release.

## Architecture direction
The intended system is hybrid: local device capabilities plus a secure remote orchestration service. The four minds are specialist roles and may later use different models or tools; they are not four separate models in this frontend. The coordinator must preserve source provenance, uncertainty, permissions and an auditable action history.

## Deploy
The GitHub Actions workflow validates the static files, uploads the Pages artifact and deploys the site. GitHub Pages must be enabled for this repository with GitHub Actions as the build and deployment source.

## Security
Never place model-provider API keys, passwords, private tokens or service credentials in browser JavaScript or this public repository. Real AI integration requires a protected backend.
