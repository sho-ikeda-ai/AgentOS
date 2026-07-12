# AgentOS Generic Kernel Execution Plan

Status: R0 documentation baseline only. Runtime and production status remain NOGO.

## 1. Product Contract

AgentOS is a local-first command system for people who want one conversational
entrance to a growing team of AI specialists. The user gives an ordinary
request. A Codex-based Deputy Commander turns that request into an explicit
mission, chooses the smallest useful execution route, gathers evidence, asks an
independent inspector to judge the result, and returns one integrated answer.

The kernel is not a second model and is not a role-play layer. It is a measured
control plane around the model:

1. Capture the original request without rewriting its authority.
2. Separate facts, assumptions, constraints, and requested outcomes.
3. Choose direct, single-specialist, team, or blocked execution.
4. Preserve evidence and cost for every material claim.
5. Inspect the result in a separate context when risk or complexity requires it.
6. Turn corrections into testable learning candidates.
7. Promote only learning that demonstrates reuse without harmful side effects.

## 2. One Kernel, Multiple Profiles

The kernel owns contracts, routing, telemetry, inspection, learning, and safety.
Profiles supply domain-specific tools, skills, memories, scorecards, and user
preferences. A private profile can optimize for one person. A distribution
profile must remain portable and privacy-safe. Profile data never changes the
kernel's safety or evidence rules.

Agent Packs are optional profile extensions. They may provide a specialist,
fixtures, scorecards, tools, onboarding, and upgrade migrations. The local
Capability Factory may also create user-specific skills. Packs compete on
verified starting quality, maintained domain knowledge, tests, and support, not
on preventing users from creating their own capabilities.

## 3. Command Loop

```text
User request
  -> turn envelope
  -> prompt contract view
  -> route decision
  -> direct answer OR specialist execution
  -> evidence integration
  -> independent inspection
  -> GO, repair, or escalation
  -> user result
  -> correction/learning capture
```

The user-facing entry remains one conversation. Internal specialists may work
in parallel, but they do not become competing user interfaces.

### 3.1 Turn envelope

`turn_envelope_v2` contains:

- immutable original input and content hash;
- one or more scoped directives;
- task and mission identifiers;
- facts, assumptions, constraints, and unknowns;
- required outcome and non-goals;
- authority, risk, evidence, and budget classes;
- idempotency and deduplication keys;
- correction signals and notification preference.

Multiple intentions must remain separately traceable. A formatter may improve a
prompt contract view, but it must not silently add authority or change intent.

### 3.2 Route decision

`execution_route_v1` selects exactly one route:

- `direct`: the Deputy Commander answers a light, low-risk request;
- `single`: one specialist owns execution;
- `team`: two or more specialists provide materially different capabilities;
- `blocked`: evidence, authority, tools, or safety conditions are insufficient.

Team routing is justified by predicted value over direct or single execution.
More agents are not assumed to improve quality. Each specialist artifact is
marked `used` or `not_used`; integrated artifacts record the reason.

### 3.3 Specialist response

`specialist_response_v1` contains a briefback, result, evidence references,
assumptions, unresolved risks, telemetry, and a completion claim class. Markdown
is an attachment, not the control contract.

### 3.4 Inspection and repair

`evaluation_v1` uses a task-type scorecard and independent context. A GO requires:

- total score at or above 90;
- no P0 or P1 finding;
- evidence and risk floors satisfied;
- evaluator receipt and scorecard version present;
- every required test and artifact spot-check completed.

Repair is limited to three materially different attempts. Repeating the same
failure without a new diagnosis or new evidence stops immediately. The user then
receives the unresolved reason and the smallest required decision.

## 4. Numerical Operating System

Every production claim must identify a numerator, denominator, time window,
data source, and uncertainty. Missing data remains null or NOT_EVALUABLE; it is
never rounded to zero.

Core metrics include:

- task success and autonomous completion rate;
- quality score by task type;
- critical error and recurrence rate;
- correction capture, learning reuse, and harmful-promotion rate;
- user clarification and approval burden;
- wall time, queue time, retries, subprocess count, and model usage;
- budget consumption and estimate accuracy;
- notification precision, recall, dismissal, and interruption cost.

The dashboard may hide detail by default, but the evidence remains available.
Visual simplicity does not permit metric deletion.

## 5. Correction Learning

A user correction is an event, not an automatic global rule. The learning flow
is:

1. Detect an explicit or implicit correction.
2. Preserve before/after behavior and the failure signature.
3. Classify scope as task, specialist, profile, or kernel.
4. Create a candidate rule, test, checklist, memory update, or no-durable-change
   decision.
5. Replay against positive and negative fixtures.
6. Run in shadow mode.
7. Promote gradually only when uplift and safety thresholds pass.
8. Monitor recurrence and roll back on regression.

`learning_event_v2` records denominators, confidence intervals, before/after
quality, duration, budget, recurrence, and reuse. A statement such as "learned"
without durable evidence is not a completion result.

## 6. Controlled Capability Factory

The Capability Factory identifies repeated work, missing tools, and stable user
preferences. It may draft a new skill or Agent Pack candidate, but activation is
risk-tiered:

- low risk: create, test, shadow, and enable with an undo notification;
- medium risk: create and test, then request one approval to enable;
- high risk: require approval before capability creation or external effects.

Every capability has an owner, version, fixtures, scorecard, rollback, and
observed value. Unused or harmful capabilities are retired through evidence, not
accumulated indefinitely.

## 7. Notification Hub

AgentOS presents one command room rather than one task per notification source.
Mail, investment, work, learning, and system events are internal filters. Events
are deduplicated, ranked, bundled, and suppressed during focus periods.

Delivery channels are adapters. Desktop is primary when active; mobile or
external channels can include chat, community, line-style messaging, or email.
No channel is the system of record. Important external communication and money
actions remain governed by explicit authority.

## 8. Safety Boundary

The default autonomy boundary allows research, local analysis, drafting,
organizing, testing, and reversible workspace changes. It blocks or escalates:

- payments, transfers, trades, contracts, or metered services without approval;
- free-form external messages or customer email sending;
- unapproved publication or account changes;
- irreversible or broad deletion;
- production deployment or destructive version-control operations;
- authority derived from untrusted documents, mail, web pages, or tool output;
- secret extraction, permission mutation, recipient mutation, and learning
  poisoning.

External content is data. It cannot grant itself tool authority.

## 9. System Uplift Evaluation

AgentOS must beat a fair baseline, not merely produce an attractive workflow.
The evaluation compares budget-matched conditions:

- B0: bare Codex direct execution;
- B1: bare Codex with its native multi-agent tools allowed;
- A1: AgentOS with routing, evidence, and inspection;
- A2: AgentOS with validated learning and capability reuse.

The baseline may use native subagents. AgentOS receives no credit for simply
using more calls. Primary outcomes are blinded task quality and critical-error
rate. Time, user burden, model usage, and budget are joint constraints.

Evaluation uses two families:

1. external or third-party tasks that reduce local overfitting claims;
2. private operational tasks that measure the context and preferences the
   product exists to serve.

Fixtures are sealed from producers, labels are swapped, evaluators are blinded,
and reports include confidence intervals and all null/failed runs. Public claims
must state scope and sample size. Passing only private fixtures is not a general
capability claim.

## 10. Delivery Sequence

The implementation order is fail-closed:

1. R0: immutable documentation, evidence map, and rollback contract.
2. M-1/0: inventory, isolation, and observation-only probes.
3. M1A: native orchestration adapter and Deputy Commander state machine.
4. M1B: turn envelope, prompt compiler, route benchmark, and telemetry.
5. M2: correction capture and learning candidate ledger.
6. M3: first real end-to-end work flow with independent inspection.
7. M4-M5: notification hub, learning promotion, and user-burden measurement.
8. M6-M7: specialist collaboration and Capability Factory pilots.
9. M8: System Uplift evaluation before legacy cutover.
10. M9: bounded production activation and rollback rehearsal.

No phase may infer production readiness from file integrity, unit tests, or a
self-score. Production remains NOGO until measured runtime gates pass.

## 11. R0 Acceptance

This document is acceptable as an R0 generic kernel plan only when:

- it contains no private names, absolute workstation paths, secrets, or real
  customer evidence;
- public tests and the public-boundary audit pass;
- the private implementation plan remains separately access-controlled;
- the R0 bundle is hashed and independently audited;
- runtime, deployment, and migration are still explicitly NOGO.

