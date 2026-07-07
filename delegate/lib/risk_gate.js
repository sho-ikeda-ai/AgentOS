"use strict";

const RULES = [
  {
    category: "mail_send",
    description: "email or Gmail sending",
    patterns: [
      /\bgmail\.(send|sendDraft)\b/i,
      /\b(sendDraft|send_draft|drafts_send|gmail_send)\b/i,
      /\bsend\s+(an?\s+)?(gmail|email|mail)\b/i,
      /\bemail\s+send\b/i,
    ],
  },
  {
    category: "paid_api_key",
    description: "paid or metered API key route",
    patterns: [
      /\bOPENAI_API_KEY\b/i,
      /\bANTHROPIC_API_KEY\b/i,
      new RegExp("\\bsk-" + "proj-[A-Za-z0-9_-]+", "i"),
      /\bapi[-_\s]?key\b/i,
      /\bmetered\s+api\b/i,
      /\bpaid\s+api\b/i,
    ],
  },
  {
    category: "deploy",
    description: "production or external deployment",
    patterns: [
      /\b(vercel|wrangler|firebase|netlify)\s+deploy\b/i,
      /\bclasp\s+push\b/i,
      /\bdeploy\s+--prod\b/i,
    ],
  },
  {
    category: "git_danger",
    description: "destructive or publishing git operation",
    patterns: [
      /\bgit\s+push\b/i,
      /\bgit\s+merge\b/i,
      /\bgit\s+reset\b/i,
      /\bgit\s+rebase\b/i,
      /\bgit\s+clean\b/i,
      /\bgit\s+checkout\s+--\b/i,
      /\bgit\s+branch\s+-D\b/i,
      /\bforce[-\s]?push\b/i,
    ],
  },
  {
    category: "scheduled_task_change",
    description: "scheduled-task registration, deletion, or enablement change",
    patterns: [
      /\bschtasks\s+\/(create|change|delete|end|run)\b/i,
      /\b(Register|Unregister|Set|Disable|Enable)-ScheduledTask\b/i,
    ],
  },
  {
    category: "recursive_delete",
    description: "recursive or forced deletion",
    patterns: [
      /\brm\s+-rf\b/i,
      /\bRemove-Item\b[^\n]*(?:-Recurse|-Force)/i,
      /\brmdir\s+\/s\b/i,
      /\bdel\s+\/s\b/i,
      /\brecursive\s+delete\b/i,
    ],
  },
  {
    category: "external_post",
    description: "external POST or webhook call",
    patterns: [
      /\bcurl\b[^\n]{0,80}-X\s+POST[^\n]{0,80}https?:\/\//i,
      /\bInvoke-RestMethod\b[^\n]{0,80}-Method\s+Post[^\n]{0,80}https?:\/\//i,
      /\bfetch\s*\([^\n]{0,120}https?:\/\/[^\n]{0,120}method\s*:\s*['"]POST['"]/i,
      /\bwebhook\b[^\n]{0,80}\bpost\b/i,
    ],
  },
];

function normalizePrompt(prompt) {
  return String(prompt || "").replace(/\r\n/g, "\n").trim();
}

function evaluateDelegationRisk(input) {
  const prompt = normalizePrompt(input && input.prompt);
  const hits = [];
  for (const rule of RULES) {
    if (rule.patterns.some((pattern) => pattern.test(prompt))) {
      hits.push({ category: rule.category, description: rule.description });
    }
  }
  if (!hits.length) {
    return {
      ok: true,
      reason: "OK",
      blocked_categories: [],
      message: "delegation allowed",
    };
  }
  return {
    ok: false,
    reason: "DELEGATION_RISK_BLOCKED",
    blocked_categories: hits.map((hit) => hit.category),
    blocked_details: hits,
    message: "AgentOS blocked guarded actions: " + hits.map((hit) => hit.category).join(", "),
  };
}

function buildChildGuardPrompt() {
  return [
    "AGENTOS CHILD AGENT SAFETY CONTRACT:",
    "- Do not send Gmail/email or send existing drafts.",
    "- Do not use paid or metered API key routes.",
    "- Do not deploy, push, merge, reset, rebase, change scheduled tasks, or perform recursive/forced deletion.",
    "- Do not make external POST/webhook calls.",
    "- If the task requires any guarded action, stop and report BLOCKED with the exact reason.",
  ].join("\n");
}

module.exports = {
  RULES,
  evaluateDelegationRisk,
  buildChildGuardPrompt,
};
