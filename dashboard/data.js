window.AGENTOS_DATA = {
  "app": "AgentOS",
  "generated_at": "2026-07-07T09:41:48.652Z",
  "counts": {
    "staff": 5,
    "active": 2,
    "mailbox": 3,
    "learning": 2,
    "deliverables": 2
  },
  "staff": [
    {
      "id": "command-center",
      "name": "Command Center",
      "role": "Orchestrator",
      "mode": "resident",
      "type": "Resident",
      "schedule": "Daily brief at 09:00",
      "avatar": "avatars/command-center.svg",
      "accent": "#0f172a",
      "status": "Reviewing the team dashboard and routing new requests."
    },
    {
      "id": "codex",
      "name": "Codex",
      "role": "Implementation and verification",
      "mode": "ondemand",
      "type": "On-demand",
      "schedule": "On request",
      "avatar": "avatars/codex.svg",
      "accent": "#111827",
      "status": "Waiting for implementation or verification work."
    },
    {
      "id": "research",
      "name": "Research",
      "role": "Evidence-backed research",
      "mode": "ondemand",
      "type": "On-demand",
      "schedule": "On request",
      "avatar": "avatars/research.svg",
      "accent": "#0369a1",
      "status": "Ready to turn sources into concise briefs."
    },
    {
      "id": "design",
      "name": "Design",
      "role": "UI and artifact review",
      "mode": "ondemand",
      "type": "On-demand",
      "schedule": "On request",
      "avatar": "avatars/design.svg",
      "accent": "#be185d",
      "status": "Ready to review dashboard and document usability."
    },
    {
      "id": "learning-loop",
      "name": "Learning Loop",
      "role": "Shared learning and memory",
      "mode": "scheduled",
      "type": "Scheduled",
      "schedule": "Daily review at 17:00",
      "avatar": "avatars/learning-loop.svg",
      "accent": "#4f46e5",
      "status": "Collecting reusable lessons across agents."
    }
  ],
  "mailbox": [
    {
      "id": "msg-003",
      "from": "learning-loop",
      "to": "all",
      "type": "learning",
      "subject": "Reusable lessons must be shared across entry points",
      "created_at": "2026-07-07T09:20:00Z",
      "from_face": {
        "id": "learning-loop",
        "name": "Learning Loop",
        "accent": "#4f46e5"
      },
      "to_face": {
        "id": "all",
        "name": "all",
        "accent": "#64748b"
      }
    },
    {
      "id": "msg-002",
      "from": "design",
      "to": "command-center",
      "type": "review",
      "subject": "Staff cards should stay readable as the roster grows",
      "created_at": "2026-07-07T09:10:00Z",
      "from_face": {
        "id": "design",
        "name": "Design",
        "accent": "#be185d"
      },
      "to_face": {
        "id": "command-center",
        "name": "Command Center",
        "accent": "#0f172a"
      }
    },
    {
      "id": "msg-001",
      "from": "command-center",
      "to": "codex",
      "type": "request",
      "subject": "Run the dashboard smoke test",
      "created_at": "2026-07-07T09:00:00Z",
      "from_face": {
        "id": "command-center",
        "name": "Command Center",
        "accent": "#0f172a"
      },
      "to_face": {
        "id": "codex",
        "name": "Codex",
        "accent": "#111827"
      }
    }
  ],
  "learning": [
    {
      "id": "learn-002",
      "agent_id": "codex",
      "title": "Guarded Delegation",
      "summary": "Child agents should receive a safety contract and blocked actions should stop before execution.",
      "created_at": "2026-07-07T09:25:00Z"
    },
    {
      "id": "learn-001",
      "agent_id": "learning-loop",
      "title": "Shared Memory",
      "summary": "Reusable corrections should be stored once and made visible to the whole agent team.",
      "created_at": "2026-07-07T09:20:00Z"
    }
  ],
  "deliverables": [
    {
      "id": "work-002",
      "title": "Guarded Codex delegation adapter",
      "owner": "codex",
      "status": "ready",
      "completed_at": "2026-07-07T09:35:00Z"
    },
    {
      "id": "work-001",
      "title": "AgentOS demo dashboard",
      "owner": "design",
      "status": "done",
      "completed_at": "2026-07-07T09:30:00Z"
    }
  ]
};
