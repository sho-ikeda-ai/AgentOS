# AgentOS Architecture

AgentOS has four small layers:

1. **Dashboard**: a static HTML app that renders agents, status bubbles, mailbox events, learning, and deliverables.
2. **Bridge**: a local-only HTTP server on `127.0.0.1:8643` for static files and chat requests.
3. **Delegation**: an optional Codex adapter. It is disabled unless `AGENTOS_ENABLE_CODEX=1`.
4. **State builder**: a deterministic script that turns sanitized JSON fixtures into `dashboard/data.js`.

The public package keeps integrations as adapters. Gmail, Slack, scheduled tasks, cloud deployment, and private memory stores should be added as plugins, not as core requirements.

## Data Flow

```text
examples/agents.config.example.json
state/demo/*.json
  -> scripts/build-dashboard-data.js
  -> dashboard/data.js
  -> dashboard/index.html
```

Chat flow:

```text
dashboard/index.html
  -> POST /api/chat
  -> dashboard/bridge/server.js
  -> demo reply or guarded Codex delegation
```

## Public Release Gate

Before publishing, run:

```powershell
npm test
npm run audit:public
```

The public audit must return `GO`.
