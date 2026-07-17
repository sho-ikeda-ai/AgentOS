# AgentOS

AgentOS is a local-first dashboard and delegation harness for running a personal team of AI agents.

It gives you a visible "AI office" for:

- agent roster management;
- current status bubbles;
- agent-to-agent mailbox events;
- shared learning and long-term memory summaries;
- deliverable and backlog visibility;
- guarded Codex delegation when explicitly enabled.

This repository is the clean public package. It does not include private customer data, local machine paths, scheduled-task backups, or personal memory files from the private development environment.

## Quick Start

```powershell
npm test
npm run build:data
npm run serve
```

Open:

```text
http://127.0.0.1:8643/
```

For a phone-friendly public demo of the classic AgentOS office layout, open:

```text
http://127.0.0.1:8643/classic.html
```

On GitHub Pages, the repository root redirects to `dashboard/classic.html`.

By default, chat runs in demo mode. To enable local Codex delegation, set:

```powershell
$env:AGENTOS_ENABLE_CODEX="1"
npm run serve
```

AgentOS never enables paid API-key routes by default.

## Repository Layout

```text
dashboard/       Browser UI and local bridge
delegate/        Codex spawn adapter and safety guardrails
examples/        Sanitized agent roster
state/demo/      Demo mailbox, learning, and deliverables
scripts/         Build and public-release audit scripts
tests/           Node test suite
docs/            Architecture and release checklist
```

## Safety Model

AgentOS blocks dangerous delegated requests before spawning a child agent. The default guard rejects:

- email or Gmail sending;
- paid API key usage;
- production deploys;
- destructive git operations;
- scheduled-task changes;
- recursive or forced deletion;
- external POST/webhook calls.

## Release Status

This is a developer-preview scaffold.

## License

MIT License. See [LICENSE](LICENSE).
