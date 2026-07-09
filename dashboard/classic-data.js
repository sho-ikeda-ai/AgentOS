window.AGENTOS_CLASSIC = {
  app: "AgentOS",
  generated_at: "2026-07-09T00:00:00.000Z",
  counts: {
    staff: 12,
    core: 6,
    skill_packs: 6,
    projects: 5
  },
  core: [
    {
      id: "command-center",
      name: "Command Center",
      type: "Resident",
      status: "I clarify goals, choose specialists, and keep the mission loop visible.",
      avatar: "avatars/command-center.svg",
      locked: true
    },
    {
      id: "codex",
      name: "Codex",
      type: "On demand",
      status: "I implement, verify, and fix code under the command loop.",
      avatar: "avatars/codex.svg",
      locked: true
    },
    {
      id: "design",
      name: "Design",
      type: "On demand",
      status: "I reduce clutter and review whether the screen is easy to understand.",
      avatar: "avatars/design.svg"
    },
    {
      id: "learning-loop",
      name: "Learning Loop",
      type: "Scheduled",
      status: "I turn corrections into reusable rules and visible memory.",
      avatar: "avatars/learning-loop.svg"
    },
    {
      id: "research",
      name: "Research",
      type: "On demand",
      status: "I gather evidence and separate facts from assumptions.",
      avatar: "avatars/research.svg"
    },
    {
      id: "ops-guard",
      name: "Ops Guard",
      type: "Resident",
      status: "I watch risky actions, budgets, and release readiness.",
      avatar: "",
      monogram: "OG"
    }
  ],
  skill_packs: [
    {
      id: "insurance",
      name: "Insurance Partner",
      type: "Skill pack",
      status: "Supports domain-specific insurance and captive advisory workflows.",
      avatar: "",
      monogram: "IP"
    },
    {
      id: "mail",
      name: "Mail Agent",
      type: "Draft only",
      status: "Routes mail requests and keeps human replies in review-first mode.",
      avatar: "",
      monogram: "MA"
    },
    {
      id: "invoice",
      name: "Invoice Agent",
      type: "Skill pack",
      status: "Organizes invoice creation steps without touching payment routes.",
      avatar: "",
      monogram: "IA"
    },
    {
      id: "dev",
      name: "Dev Lead",
      type: "Skill pack",
      status: "Plans implementation chunks, tests, and release gates.",
      avatar: "",
      monogram: "DL"
    },
    {
      id: "finance",
      name: "Finance Agent",
      type: "Skill pack",
      status: "Structures research tasks and evidence registers for investments.",
      avatar: "",
      monogram: "FA"
    },
    {
      id: "investor-brain",
      name: "Investor Brain",
      type: "Skill pack",
      status: "Challenges market hypotheses and records validation gaps.",
      avatar: "",
      monogram: "IB"
    }
  ],
  projects: [
    {
      id: "classic-proof",
      title: "AgentOS live collaboration proof",
      subtitle: "A visible command loop with assigned specialists, progress, and review.",
      state: "Done",
      mode: "real",
      agents: ["command-center", "codex", "design", "learning-loop"],
      progress: 100,
      alert: "",
      logs: [
        "Command Center clarified the mission.",
        "Codex implemented the demo shell.",
        "Design reviewed the visible flow.",
        "Learning Loop captured reusable feedback."
      ]
    },
    {
      id: "new-project-a",
      title: "New project",
      subtitle: "Drag specialists onto a project and start with a command brief.",
      state: "Done",
      mode: "demo",
      agents: ["command-center", "codex"],
      progress: 100,
      alert: "",
      logs: [
        "Project objective created.",
        "Specialists assigned.",
        "Review gate passed."
      ]
    },
    {
      id: "new-project-b",
      title: "New project",
      subtitle: "Shows how a failed review asks for user attention.",
      state: "Needs review",
      mode: "demo",
      agents: ["command-center", "codex", "design"],
      progress: 80,
      alert: "Open Codex and review the failure",
      logs: [
        "Implementation complete.",
        "Inspector found one unresolved issue.",
        "Waiting for human review."
      ]
    },
    {
      id: "smoke",
      title: "Smoke test",
      subtitle: "Static public demo of the same control pattern.",
      state: "Done",
      mode: "demo",
      agents: ["command-center", "codex"],
      progress: 100,
      alert: "",
      logs: [
        "Static page rendered.",
        "No private local API is exposed."
      ]
    },
    {
      id: "memory",
      title: "Learning memory review",
      subtitle: "Reusable lessons are kept visible instead of hidden in one agent.",
      state: "Queued",
      mode: "demo",
      agents: ["command-center", "learning-loop"],
      progress: 35,
      alert: "",
      logs: [
        "Lessons collected.",
        "Metrics and reuse checks are next."
      ]
    }
  ]
};
