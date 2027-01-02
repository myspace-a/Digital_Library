# Digital Library — Project Workflow

## 1. Purpose

This document defines how the Digital Library project is planned, designed, developed, tested, reviewed, released, and maintained.

It is the project's operational workflow and should be used as a reference by all project-related ChatGPT conversations and development activities.

The underlying development principles and methodology are maintained separately in the **AI Development Playbook** repository. The Digital Library project adopts the parts of that methodology that are relevant to its needs.

The objective is to establish a repeatable workflow in which:

- requirements are separated from implementation;
- important decisions are recorded and traceable;
- project work is managed independently from ChatGPT conversations;
- source code and project history are maintained in GitHub;
- implementation is performed through controlled development workflows;
- testing takes place before release;
- user data is protected;
- learnings are converted into improvements to the development methodology;
- the project remains understandable even when individual ChatGPT conversations are no longer available.

---

# 2. Project Configuration

This workflow is applied to the **Digital Library** project using the following project systems.

| Area | System | Project / Repository |
|---|---|---|
| Project management | Jira | **Digital-Library (`DL`)** |
| Source code | GitHub | **`myspace-a/Digital_Library`** |
| Stable project documentation | GitHub | **`myspace-a/Digital_Library`** |
| Production application | GitHub Pages | **`myspace-a.github.io/Digital_Library`** |
| Development methodology | GitHub | **`myspace-a/AI-Development-Playbook`** |

### 2.1 Jira

The Digital Library project is managed in the Jira project:

**Digital-Library (`DL`)**

Jira is used to manage:

- requirements;
- features;
- tasks;
- bugs;
- project decisions;
- priorities;
- status;
- relationships between work items.

Project decisions are recorded in Jira so that they remain traceable independently of ChatGPT conversations.

The detailed rules for using Jira are maintained in **[JIRA_ISSUE_USAGE.md](JIRA_ISSUE_USAGE.md)**.

This document defines:
- The purpose and appropriate use of each Jira issue type.
- How issues should be related to each other.
- Requirement identification, lifecycle and maturity tracking.
- Workflows for Requirements, Tasks and Bugs.
- The division of responsibilities between Jira and GitHub.

These rules provide the practical operating guidelines for applying Jira within the project workflow.

### 2.2 GitHub

The Digital Library source code and project documentation are maintained in:

**`myspace-a/Digital_Library`**

GitHub is used for:

- source code;
- branches;
- commits;
- pull requests;
- tags;
- releases;
- stable project documentation.

**Repository documentation under [DL-7](https://myspace-a.atlassian.net/browse/DL-7)**

- `docs/` contains active project documentation.
- The [R2 Requirements Index](requirements/r2/README.md) links to Feature specifications.
- `docs/architecture/` contains architecture decisions and specifications.
- `docs/reference/` holds historical and supporting material, including the
  [R1 requirements](reference/r1/R1_REQUIREMENTS.md),
  [development learnings](reference/DEVELOPMENT_LEARNINGS.md) and
  [project history](reference/Digital%20Library%20%E2%80%94%20Project%20History%20and%20Reference.md).

These references carry no authority over R2 requirements. R2 development starts
from the R1 application code. Verify inherited behaviour against R2 requirements
before counting it as verified for R2.

### 2.3 Production

The current production application is deployed through GitHub Pages:

**`https://myspace-a.github.io/Digital_Library/`**

The production environment is treated as the version used with real user data and is therefore subject to the project's data-protection and release principles.

### 2.4 AI Development Playbook

The reusable development methodology is maintained separately in:

**`myspace-a/AI-Development-Playbook`**

The Digital Library project adopts the relevant methodology from this repository.

Project-specific adaptations remain documented in this project's `PROJECT_WORKFLOW.md`.

The relationship is:

```text
AI Development Playbook
        │
        │ reusable methodology
        ▼
Digital Library PROJECT_WORKFLOW.md
        │
        │ project-specific application
        ▼
Digital Library Project
```

Changes to the general methodology should be made in the AI Development Playbook rather than directly treating a project-specific practice as a universal rule.

---

# 3. Core Workflow Principles

The project follows these principles.

## 3.1 Separate thinking from implementation

Requirements, architecture, design and decisions should be established before implementation whenever practical.

ChatGPT conversations are used for thinking, analysis, exploration, design and coaching.

Implementation is performed through the project's defined development tools and workflow.

## 3.2 Separate project management from conversations

ChatGPT conversations are working sessions, not the permanent project-management system.

Durable project information should be recorded in the appropriate project system.

In particular:

- Requirements → Jira for tracking and GitHub for specifications
- Decisions → Jira
- Bugs → Jira
- Tasks → Jira
- Source code → GitHub
- Releases → GitHub
- Stable technical documentation → GitHub
- Reasoning and exploration → ChatGPT
- Methodology and reusable development practices → AI Development Playbook

### 3.3 One source of truth for each type of information

Information should have a clear home.

| Information | Primary system |
|---|---|
| Requirement IDs, scope and release allocation, status, maturity, relationships and backlog | Jira |
| Detailed requirements, behaviour and acceptance criteria | GitHub |
| Decisions | Jira |
| Tasks | Jira |
| Bugs | Jira |
| Source code | GitHub |
| Branches and commits | GitHub |
| Releases and tags | GitHub |
| Stable project documentation, including the development workflow, decision records and package guidance | GitHub |
| Controlled links to private Office masters | Jira |
| Word, Excel and other supporting Office masters | Google Drive |
| Working documents, exploratory analysis, generated deliverables and historical archives | ChatGPT Library |
| Architecture documentation | GitHub |
| Development methodology | AI Development Playbook |
| Working discussions | ChatGPT |
| Implementation | Development tool / coding agent |
| Test evidence | Project test records / Jira / GitHub (sanitised evidence only in GitHub), according to project needs |

A ChatGPT conversation should not become the only place where an important project decision exists.

#### Office document management

Keep one master per document in the private Google Drive folder **Digital Library Project**.
Keep the folder flat until additional organisation is useful. Use Drive version
history for approved revisions. Keep the filename stable and avoid competing
copies with suffixes such as `final`, `final-v2` or `(1)`.

Jira remains the project management system of record. Put controlled links
on the relevant issue. In public GitHub documentation, cite the exact filename
and link to that issue, as in the [DL-37 decision record](project-management/DL-37-R2-DECISIONS.md).
Never publish private Google Drive or ChatGPT Library URLs in GitHub.
Office documents cannot override approved Jira decisions or authoritative
GitHub specifications.

When creating a deliverable, agree with the owner how it will be used.

- **Frozen planning baselines** preserve the scope or plan as approved.
  Keep them intact when tracking subsequent progress.
- **Historical decision support** preserves earlier analysis for traceability.
  For example, the DL-37 Decision 4 Word review is historical. The approved
  matrix and recorded decisions govern scope.
- **Actively maintained documents** evolve through approved revisions of
  the same Drive file.

#### Revising an Office master

1. Retrieve the current master from Drive and note its version or last
   modification time. Never start from a ChatGPT Library archive.
2. Give a working copy of that version to the authorised AI tool or editing application.
3. Make the requested changes, preserving the original file format and unrelated content.
4. Compare the revision with the master. Check the changes against the relevant
   decisions and specifications, including formulas, layout and links as applicable.
5. Obtain project-owner approval before publishing.
6. Recheck the Drive version. If it changed during editing, reconcile the edits
   with the latest master and repeat review and approval before proceeding.
7. Save the approved revision as a new version of the existing Drive file to
   preserve its identity and links. If the tool cannot do this directly, select
   the existing file in Drive and use **Manage versions** → **Upload new version**.
8. Reopen the master through Jira, verify the approved content and check
   the filename and relevant references in Jira and GitHub.
9. Archive working copies in ChatGPT Library when useful for traceability.
   Treat archived copies as historical references only.

## 3.4 Protect working software and user data

Changes must be introduced in a controlled manner.

Before risky changes:

1. identify the affected data and functionality;
2. establish a rollback or recovery strategy;
3. test using appropriate test data where possible;
4. verify the result before releasing.

For applications containing valuable user data, data preservation takes priority over convenience.

## 3.5 Keep development, testing and production distinct

The project must explicitly define how development, testing and production are separated.

The exact implementation depends on the project architecture, but the workflow must answer:

- Where is new code developed?
- Where is it tested?
- What represents production?
- How does code move between these environments?
- Which data is allowed in each environment?
- How is production data protected?

An identified gap in environment separation should become an explicit project decision rather than remaining only a learning.

---

# 4. Tools and Responsibilities

The project uses a combination of tools. Each tool has a defined purpose.

## 4.1 Jira

### Objective

Jira is the project's **project-management system of record**.

### Scope

Jira tracks:

- requirements;
- features;
- tasks;
- bugs;
- decisions;
- priorities;
- status;
- relationships between work items;
- release-related work.

Jira answers:

> **What are we doing, why are we doing it, and what is its current status?**

Jira does not replace GitHub as the source-code repository.

---

## 4.2 GitHub

### Objective

GitHub is the project's **source-code, version-control and stable documentation system**.

### Scope

GitHub contains:

- source code;
- branches;
- commits;
- pull requests;
- tags;
- releases;
- project documentation;
- architecture documentation;
- project workflow documentation;
- other stable project artifacts.

GitHub answers:

> **What has actually been built, how has it changed, and what is the released version?**

---

## 4.3 ChatGPT

### Objective

ChatGPT is the project's **thinking, coaching and analysis environment**.

### Scope

ChatGPT is used for:

- requirements analysis;
- product thinking;
- architecture discussions;
- UX/UI discussions;
- technical coaching;
- problem solving;
- decision analysis;
- review of implementation approaches;
- preparation of Codex execution prompts (section 4.4);
- test planning;
- interpretation of errors;
- project-management coaching;
- retrospective analysis.

ChatGPT conversations are not considered the permanent system of record.

Important conclusions reached in ChatGPT should be transferred to Jira or GitHub as appropriate.

---

### Owner decisions and delegation (DL-236)

Group decisions by their consequences for the owner, including during
coaching and retrospectives. Explain the reason and trade-off briefly.

- **L1** Obtain explicit approval for material product, scope, architecture,
  cost, privacy, security, data protection, destructive, production or
  hard-to-reverse decisions and exceptions to approved boundaries.
- **L2** Bring related design or technical choices with lasting consequences
  to one owner review with a recommendation and meaningful alternatives.
- **L3** Resolve routine reversible technical details within approved scope.
- **L4** Carry out authorised inspection, execution, checks and evidence
  preparation. Escalate material conflicts or missing authority.

These levels grant no new permissions. Preserve owner acceptance and all
existing authorisations for external changes, merges and releases.

## 4.4 Coding Agent / Codex Cloud and CLI

### Objective

Use Codex Cloud and Codex CLI for **controlled implementation and repository changes**, including documentation and application development.

### Scope

The coding agent may:

- inspect the repository;
- implement approved requirements;
- modify source files;
- create tests;
- run development checks;
- prepare commits or branches according to the project workflow.

The coding agent should not independently redefine product requirements or make significant architectural decisions without those decisions being reviewed.

### Codex environment management

Use one dedicated Codex Cloud environment for Digital Library by default.
Reuse it for documentation, implementation, bug fixes and technical testing.
Create additional environments only when different technical, dependency or
security requirements justify them.

Codex working environments are workspaces for repository changes. The
application's Development, Test and Production environments have separate
roles (section 14). Explicitly identify the intended base branch for each task.

### Codex task management

When preparing execution prompts, ChatGPT should organise work into coherent,
independently reviewable work packages. Recommend a new Codex task or a
follow-up in an existing task, suggest a title including the Jira key where
applicable, and identify dependencies on earlier tasks and any required merges.

- Continue the same task for corrections, refinements and related scope
  extensions within the approved work package. Avoid unnecessary fragmentation.
- Start separate tasks for independent objectives or deliverables and for
  activities that need different branching or review strategies.
- Normally start a new task once the previous work package is complete and
  merged or committed directly to the target branch.

One ChatGPT conversation or Jira issue may lead to several Codex tasks.
A task does not automatically require a dedicated GitHub branch. Follow the
branching and review strategy in section 13 (DL-7), taking account of the
complexity and risk of the change.

### Execution route and independent review

1. Stay in the primary session when authorised and able to perform the
   work safely, inspect the diff and validate the result. Confirm capabilities
   for the actual operation, including binary assets or PRs when required.
2. Otherwise use Codex Cloud for repository tasks or CLI for local development
   and debugging. Give a short brief with exact repository references.
3. For missing inputs attach one versioned Markdown brief or ZIP containing
   instructions, approved decisions, open points and required assets. Verify
   the contents and check hashes for frozen evidence before editing.
4. Use conversation references for background only. Verify access to files
   explicitly. Use a detailed manual handover only if simpler routes fail.

The executor checks the diff, fixes in-scope discrepancies and reruns checks.
Independently compare the actual revision and evidence with approved decisions,
acceptance criteria and protected boundaries. A separate chat is optional.
Report limitations, remaining risks and material exceptions for owner acceptance.
Distinguish local work, remote publication, merge, deployment and acceptance.

### ChatGPT-to-Codex handover

ChatGPT analyses the work, supports decision discussions, refines requirements
and prepares execution prompts. Codex carries out approved repository changes
and performs appropriate technical validation.

Make each new task prompt self-contained. Do not assume Codex can access
previous ChatGPT conversations or unrelated Codex tasks. Include the following
where applicable.

- Suggested title and task objective
- Repository and target base branch
- Jira keys and requirement IDs
- Approved decisions and requirements
- Relevant existing documentation
- Required changes and scope boundaries
- Dependencies and prerequisites
- Acceptance criteria
- Validation and testing expectations
- Expected delivery and completion report

Refer to [AGENTS.md](../AGENTS.md) and authoritative repository documentation
for standing instructions instead of repeating them in every prompt. GitHub
remains the permanent source of truth for repository changes and stable project
documentation. Do not rely on Codex task history for permanent project knowledge.

---

## 4.5 AI Development Playbook

### Objective

The AI Development Playbook contains the **reusable methodology and lessons learned across projects**.

It should contain practices that are useful beyond one individual project.

Examples:

- AI-assisted development principles;
- project workflow patterns;
- chat organization;
- requirement management;
- decision management;
- AI coding-agent practices;
- testing practices;
- Git/GitHub practices;
- environment management;
- data protection practices;
- lessons learned from projects.

Project-specific decisions should remain in the individual project.

---

# 5. Information Flow

The project follows this general information flow:

```text
Idea / Problem / Learning
          │
          ▼
     Analysis
          │
          ├──────────────► Learning
          │                    │
          │                    ▼
          │              Methodology
          │                    │
          │                    ▼
          │          AI Development Playbook
          │
          ▼
   Requirement / Decision
          │
          ▼
        Jira
          │
          ▼
 Design / Architecture
          │
          ▼
   Implementation Plan
          │
          ▼
 Codex Cloud or CLI
          │
          ▼
       GitHub
          │
          ▼
 Development Testing
          │
          ▼
      QA / Review
          │
          ├──► Bug ──► Jira ──► Fix
          │
          ▼
       Release
          │
          ▼
     Production
          │
          ▼
     Retrospective
          │
          ▼
       Learning
```

This creates a continuous improvement loop:

```text
Project → Learning → Methodology → Future Projects
```

---

# 6. Learning → Decision → Methodology

One of the most important principles of the workflow is distinguishing between a **learning**, a **project decision**, and a **methodology improvement**.

They are related but are not the same thing.

## 6.1 Learning

A learning is something discovered through experience.

Example:

> The project did not have a clearly defined distinction between development, test and production.

A learning does not automatically change the project.

---

## 6.2 Project Decision

A decision is a deliberate choice made as a consequence of analysis.

Example:

> R2 will explicitly define separate development, test and production environments.

The decision belongs to the project and should be recorded in Jira.

---

## 6.3 Methodology

A methodology improvement is a reusable principle that should apply to future projects.

Example:

> Every new software project should explicitly define its development, test and production environments during architecture planning.

This belongs in the AI Development Playbook.

---

## 6.4 Learning conversion schema

```text
Experience
    │
    ▼
Learning identified
    │
    ▼
Is a project change required?
    │
    ├── No ──► Record learning
    │
    └── Yes
          │
          ▼
     Decision required
          │
          ▼
     Decision discussion
          │
          ▼
     Decision recorded in Jira
          │
          ▼
     Project artifacts updated
          │
          ▼
Does this have value beyond this project?
          │
          ├── No ──► Project-specific knowledge
          │
          └── Yes
                │
                ▼
        Methodology improvement
                │
                ▼
       AI Development Playbook
```

This prevents a project-specific decision from automatically becoming a universal rule.

---

# 7. ChatGPT Conversation Structure

Use one primary chat per package through acceptance. Sections 7.1–7.8
describe roles. Add a specialist or execution chat only for a clear benefit.
Use Dots selectively for advance research or realistic simulations when
access is confirmed and the expected benefit justifies the effort.

The receiving session retrieves Jira status and decisions plus GitHub
specifications and evidence. A short start or completion message should
identify the package, issue, branch or PR and next authorised action.
The originating session preserves missing context such as reasons, open
questions and exact approved asset versions. Flag stale or conflicting records.

Focus owner involvement on architectural trade-offs, realistic UI journeys,
business rules and exceptions for requirements, provider eligibility, privacy,
cost and independent recovery for feasibility, functional acceptance for builds,
user testing and material defects for QA, and explicit release authorisation.

A single large conversation should not become the permanent container for all project knowledge.

## 7.1 Project Coaching Chat

### Purpose

Provides overall project coaching and helps coordinate the development approach.

### Typical topics

- project workflow;
- methodology application;
- development practices;
- tool usage;
- project-management questions;
- interpretation of lessons learned;
- deciding which dedicated chat should handle a topic.

### Should not become

The permanent repository for detailed requirements, decisions or implementation discussions.

---

## 7.2 Requirements / Product Chat

### Purpose

Defines what the application should do.

### Typical topics

- product requirements;
- user needs;
- features;
- acceptance criteria;
- priorities;
- functional behaviour;
- product constraints.

### Output

Coordinated Jira and GitHub updates following the [Feature refinement process](JIRA_ISSUE_USAGE.md#9-sources-of-truth-and-update-process).

---

## 7.3 Decision Chat

### Purpose

Discusses one significant project decision.

Each major decision should preferably have its own dedicated conversation.

### Typical process

```text
Jira: Decision required
        │
        ▼
Dedicated Decision Chat
        │
        ▼
Context
        │
        ▼
Options
        │
        ▼
Analysis
        │
        ▼
Recommendation
        │
        ▼
Decision accepted
        │
        ▼
Jira updated
        │
        ▼
Project documentation updated if required
```

A Decision Chat should not become a general project discussion.

---

## 7.4 Architecture Chat

### Purpose

Discusses the technical structure of the application.

### Typical topics

- architecture;
- data model;
- components;
- APIs;
- storage;
- security;
- environments;
- integration;
- technical constraints;
- migration strategies.

The resulting architecture should be documented in GitHub where appropriate.

---

## 7.5 UI/UX Chat

### Purpose

Defines the user experience and visual behaviour.

### Typical topics

- navigation;
- screens;
- layouts;
- interaction patterns;
- accessibility;
- responsive behaviour;
- visual design;
- usability.

The UI/UX discussion should produce sufficiently clear requirements before implementation.

---

## 7.6 Build Chat

### Purpose

Controls implementation of a defined work package.

Preferably one Build Chat is used for one coherent feature or work package.

### Typical flow

```text
Approved Requirement
        │
        ▼
Build Chat
        │
        ▼
Approved scope (section 4.4)
        │
        ▼
Authorised session or Codex
        │
        ▼
Repository changes
        │
        ▼
Tests
        │
        ▼
Review
        │
        ▼
GitHub
```

The Build Chat should not redefine unrelated requirements.

---

## 7.7 QA / Review Chat

### Purpose

Reviews implemented functionality independently from the implementation discussion.

### Typical topics

- test results;
- regression testing;
- acceptance criteria;
- bugs;
- edge cases;
- release readiness;
- code review observations.

Bugs discovered during QA should be recorded in Jira.

---

## 7.8 Learning / Retrospective Chat

### Purpose

Capture significant lessons at package closure. Consolidate at milestones,
after material incidents or when recurring friction warrants a change.

Once per package, estimate active owner minutes for decisions, administration
and transfer, and technical validation separately. Count material approvals,
routine approval requests, preventable correction cycles and unresolved material
discrepancies. Note significant findings by source and whether preparation
helped. Separate planned refinement from rework. Mark missing measures unknown.
Record AI waiting separately only when useful. Retain the 99-hour roadmap
estimate until the planned review after M1.

### Typical topics

- what worked;
- what failed;
- what was inefficient;
- mistakes;
- process improvements;
- AI-assisted development lessons;
- project-management lessons.

Relevant learnings are evaluated for conversion into:

- project decisions;
- project methodology;
- AI Development Playbook improvements.

---

# 8. Chat Lifecycle

A chat is a **working environment**, not a permanent knowledge repository.

At the end of a significant discussion:

1. Identify decisions made.
2. Identify requirements created or changed.
3. Identify open decisions.
4. Identify bugs or tasks.
5. Identify useful learnings.
6. Transfer durable information to the appropriate system.
7. Close or archive the conversation when appropriate.

The objective is that the project can continue even if a particular ChatGPT conversation is no longer available.

---

# 9. Requirements Workflow

Requirements should follow this lifecycle:

```text
Idea / User Need
      │
      ▼
Requirements Chat
      │
      ▼
Requirement defined
      │
      ▼
Jira
      │
      ▼
Prioritised
      │
      ▼
Architecture / UX analysis
      │
      ▼
Implementation
      │
      ▼
Testing
      │
      ▼
Accepted
      │
      ▼
Released
```

Requirements should include, where appropriate:

- description;
- business/user objective;
- scope;
- acceptance criteria;
- dependencies;
- priority;
- related decisions;
- related implementation work.

---

# 10. Decision Management

Important decisions should be explicitly recorded.

## 10.1 Decision definition

A decision records:

- what was decided;
- why it was needed;
- alternatives considered;
- rationale;
- consequences;
- related requirements or work.

## 10.2 Decision template

```text
Decision
What have we decided?

Context / Problem
Why did we need to make this decision?

Alternatives Considered
What alternatives were evaluated?

Rationale
Why was this option selected?

Consequences
What does this decision mean for the project?

Related Issues
Which Jira requirements, tasks, bugs or decisions are affected?
```

## 10.3 Decision lifecycle

```text
Decision identified
       │
       ▼
Jira issue created
       │
       ▼
Dedicated Decision Chat
       │
       ▼
Options analysed
       │
       ▼
Decision accepted
       │
       ▼
Jira updated
       │
       ▼
Documentation updated
       │
       ▼
Implementation / follow-up work
```

---

# 11. Bug Management

Bugs should be managed through Jira rather than maintained only in a static `KNOWN_BUGS.md` file.

Typical lifecycle:

```text
Bug discovered
      │
      ▼
Jira Bug
      │
      ▼
Triage
      │
      ▼
Open
      │
      ▼
In Progress
      │
      ▼
Fixed
      │
      ▼
Testing
      │
      ├── Failed ──► In Progress
      │
      ▼
Done
```

A bug should contain enough information to reproduce and verify the problem.

Where appropriate:

- expected behaviour;
- actual behaviour;
- reproduction steps;
- environment;
- severity;
- affected version;
- screenshots/logs;
- related requirement;
- fix;
- verification result.

---

# 12. Development Workflow

Use the roadmap dependencies to choose one ready outcome the owner can review.
The [R2 Package Guide](project-management/R2-PACKAGE-GUIDE.md) lists the
prerequisites, suggested chat and first review point for each package.
A package may span Features, working sessions and Codex tasks. Take shared
design or feasibility questions to Architecture or UI/UX with an example.
Check the owning specifications and refine open behaviour progressively in
each Feature chat. Confirm prerequisites and approval before implementation
in Build. Take the build and results to QA for acceptance review. Record the
outcome before selecting the next ready work.

Before reusing R1 functionality, Codex assesses what to retain, whether to
split affected large files and how to verify preserved behaviour. Include
any proposed split in the implementation scope for owner approval.

Define one approved work package, exclude unrelated changes and assess risk
and complexity before selecting a development path under DL-7.

```text
Approved requirement or task → design and planning → risk assessment
  ├─ Simple, low risk → implement and check → commit directly to release-2
  └─ Significant or risky → temporary branch from latest release-2
       → implement, check and commit → preview and PR review
       → owner-authorised merge into release-2
Both paths → stable Test deployment → testing and acceptance → section 17
```

Direct work is optional for low-risk changes. Apply the checks relevant to
the scope. Production recovery follows the separate path in section 17.5.

---

# 13. Git and GitHub Workflow

Keep commits understandable and documentation alongside the project. Use
Jira for project management and keep releases identifiable and reproducible
from GitHub.

## 13.1 Branching strategy

Retain both permanent branches. `main` serves Production and keeps R1 until
the authorised R2 release. `release-2` is the permanent R2 development branch.

Simple documentation updates, minor UI changes and straightforward bug fixes
may go directly to `release-2` when low risk. Use temporary branches for
significant or risky changes, including major features, database structure,
synchronisation, backup and experimental development.

## 13.2 Temporary branches

- Explicitly identify the target branch in each Codex task.
- Start temporary R2 branches from the latest `release-2`. For production recovery only,
  branch from `main` and exclude unreleased development changes.
- Use `<prefix>/<Jira-ID>-<short-description>` with `feature/`, `fix/`,
  `docs/` or `experiment/`, for example `feature/DL-25-backup`.
- Normally keep one active temporary working branch. Delete it after confirming
  a successful merge and, for recovery, successful recovery validation.
  Never delete unmerged work without explicit authorisation.

## 13.3 Pull requests and merges

Merge approved temporary development work into `release-2` by pull request (PR).
All changes to `main` require a PR. Codex may implement, validate technically
and report. ChatGPT and/or the project owner review against approved requirements.
No second human reviewer is mandatory.

Before **every** PR merge, confirm approved scope, relevant checks and tests,
absence of unrelated changes, disclosure of limitations and risks, and explicit
project-owner authorisation for that merge.

## 13.4 Branch protection

Both inspected rulesets are active, have no bypass actors and prohibit force
pushes and deletion.

- [Main ruleset](https://github.com/myspace-a/Digital_Library/rules/29370000)
  prohibits direct commits and requires a PR with zero mandatory reviewer
  approvals. Extra approval applies to unattributed changes. Review that
  setting if it impedes the solo owner.
- [Release-2 ruleset](https://github.com/myspace-a/Digital_Library/rules/29370053)
  allows direct commits. The low-risk limit, PRs for temporary branch merges
  and explicit owner authorisation are procedural requirements.

Live push and merge protection tests remain outstanding.

---

# 14. Environment Workflow

The project must define at least the conceptual environments:

```text
Development
     │
     ▼
Testing
     │
     ▼
Production
```

### Development

Used for active implementation and experimentation.

### Test

Used to verify functionality before release.

### Production

The version used by real users and/or containing real user data.

The project must document:

- how software moves between environments;
- how configuration differs;
- how data differs;
- what testing is required;
- how rollback is performed.

Production data must not be unnecessarily exposed to development or testing.

### 14.1 Current Digital Library Environment Configuration

**Before publication (DL-236).** Before creating a remote branch, pushing
or opening a PR, the executor checks the target, build triggers, output
directory, exposure of existing and changed files, access controls and
cleanup route. Assume root publication until isolation is verified. A
documentation change can publish the entire tree. Verify any required
exclusion before the triggering action. If exposure exceeds authorisation
or a required safeguard cannot be enforced, stop locally and report the gap.
The coordinator checks revision-specific evidence, automates repeatable
checks where practical and escalates residual risk to the owner. Check
direct URLs as well as the homepage when exposure matters.

**P05.4 · Controlled publication, approved 2 January 2027.** The owner brought
[DL-238](https://myspace-a.atlassian.net/browse/DL-238) forward under P05.2.
P05.4 supersedes the requirement for all historical cache exclusions to pass
before [DL-241](https://myspace-a.atlassian.net/browse/DL-241) publication.
Publish P05 on a dedicated GitHub branch after verifying that publication
cannot trigger a deployment. Obtain separate owner authority for merge,
controlled Test deployment, acceptance and closure.

Repeat the [M1 direct checks](testing/r2/M1.md) during Test validation.
If all exclusions pass, prepare DL-238 for closure. Unchanged historical
responses without sensitive information, new exposure or material risk
remain corrective work under DL-238 and alone do not block P05 acceptance
or P06 development. Stop the affected activity and escalate any new exposure,
sensitive content or failed isolation safeguard. Production remains separate.

**Cloudflare Test as of 2 January 2027.** Automatic stable deployments are paused.
The custom preview filter includes only `build/DL-238-dist`. Verify settings
again before each publication. These controls supersede the December trigger
settings recorded below. Build from the repository root with
`node scripts/build-test.mjs`, output `dist`. Only the generated Test shell,
script, stylesheet, manifest, two icons and worker belong in the output.
This build omits Drive sign-in and the inherited Google Books key.
Do not use it for Production. Review all new public assets explicitly. Keep
source, tests, design evidence and development files outside the allowlist.

Run `python tests/dl238/check.py` with Node 24, Python 3 and Playwright Chromium
installed. Set P05_CHROMIUM to a compatible executable when needed. Use synthetic
data. Confirm direct file exclusions on an authenticated preview and public Test,
including B8 HTML, a screenshot and this document. Compare bodies even for HTTP
200 responses. Test fresh and previously cached browsers online and offline.
Wait for the new worker to control the page. A stale offline client can retain
old responses until it reconnects and updates. Check old deployment URLs separately.
Check the deployment origin before the application controls the browser, then
repeat with the worker active. A worker-generated denial alone does not establish
origin isolation. Compare the build identifier in the Pages log with the local
build and check the number of files uploaded and reused.
Repeat after application-only and documentation-only changes. Record the running
commit, build triggers, output, access checks and remaining gaps in M1 evidence.

The current Digital Library R2 environment strategy, approved under Jira decision DL-2, is:

| Environment | Selected approach | Purpose |
|---|---|---|
| Development | Codex Cloud / Codex CLI / ChatGPT | Development and implementation |
| Test | Cloudflare Pages | Deployment and testing before production |
| Production | GitHub Pages | Live application used with real library data |

**Deployment configuration recorded under DL-7 on 12 December 2026**

- [Stable Test](https://digital-library-d19.pages.dev/) is public, with optional
  PWA installation. Cloudflare Pages automatically deploys `release-2` from
  `myspace-a/Digital_Library`. Its “production” label identifies the primary
  deployment for project Test. Build watch paths include all files, so
  documentation-only deployments are expected and acceptable.
- Cloudflare creates separate previews for temporary branches. All non-primary
  branches, including `main`, are eligible. Cloudflare Access protects previews
  by configuration. This leaves stable Test and Production sources unchanged.
- [Production](https://myspace-a.github.io/Digital_Library/) remains on GitHub
  Pages. An authorised merge into `main` triggers “Pages build and deployment”
  using “Deploy from a branch” and `/ (root)`. Changes to `release-2` do not
  publish to Production.

The configuration and latest Cloudflare deployment commit were verified on
that date. GitHub Pages configuration inspection did not execute or validate
a new production deployment. No configuration change is required.

Use test data only on Test and previews. Neither may modify production
synchronisation or backup files. Investigate deployment failures before
dependent work proceeds. Test changes before promotion. Reconsider hosting
providers only through an explicit decision preserving environment separation.

**Outstanding checks** include independent functional validation of stable
Test routing and preview authentication, functional preview testing on the
first temporary feature branch, and confirmation of Test/Production cloud
data isolation before synchronisation or backup tests.

---

# 15. Data Protection

For applications containing valuable user data, data safety is a first-class architectural concern.

Before implementing changes that affect stored data:

1. identify the affected data;
2. understand the current data format;
3. define migration requirements;
4. define backup/recovery requirements;
5. define rollback options;
6. test with non-production data;
7. verify migration results;
8. only then release to production.

The workflow must avoid assumptions such as:

> "The application works, therefore the data is safe."

Application functionality and data safety are separate concerns.

Application rollback restores code. Data recovery separately restores or
converts library records and requires explicit authorisation. Follow the
[DL-4 migration strategy](architecture/Data%20Migration%20strategy.md) and
[DL-5 backup and recovery strategy](architecture/Back%20up%20strategy.md).
See section 17.5 for compatibility checks.

---

# 16. Testing Workflow

Testing should be defined before implementation is considered complete.

Testing should cover, where applicable:

- functional requirements;
- acceptance criteria;
- regression;
- data integrity;
- import/export;
- migration;
- error handling;
- responsive UI;
- browser compatibility;
- PWA behaviour;
- performance;
- security;
- production deployment.

A feature is not complete merely because the implementation compiles or appears to work during development.

Codex runs repeatable checks. ChatGPT or Dot summarises the evidence.
The owner checks representative Android journeys, recovery on a second
device and migration on PC, and accepts milestones. Keep one sanitised
record per milestone under `docs/testing/r2/`. Identify the build, running
version, device, environment and requirement IDs. Compare expected and
observed results, mark untested criteria and retain original failures and
retests with their respective builds. Link the record from Jira. Store real
exports, backups and sensitive evidence privately.

A failed or untested required criterion keeps the milestone open.
Independent Test work can continue. Production needs separate owner
authorisation under section 17.

Track implementation completion, deployment success and requirement verification
separately. Verify behaviour against acceptance criteria. Exercise previews
and check isolation as specified in section 14.1. After production deployment
or recovery, confirm the served version in the browser and installed PWA,
essential functions and data integrity. Rehearse rollback safely with test
data before the first R2 production release. That rehearsal and R1/R2 data
compatibility assessment remain outstanding.

---

# 17. Release Workflow

[DL-7](https://myspace-a.atlassian.net/browse/DL-7) governs release and recovery.
Use the unchecked templates below for each applicable operation.

## R2 Development and Release Strategy — DL-37

The project owner approved [DL-37](https://myspace-a.atlassian.net/browse/DL-37)
Decision 4 on 20 December 2026. Develop R2 progressively on `release-2` and
validate each increment in Cloudflare Pages Test under
[DL-2](https://myspace-a.atlassian.net/browse/DL-2) and
[DL-7](https://myspace-a.atlassian.net/browse/DL-7). Keep R1 live on GitHub
Pages Production throughout development. There are no intermediate production
releases.

- **Scenario A (144 requirements)** is the internal milestone for developing
  and validating the foundation of R2. It stays in Test.
- **Scenario B (155 requirements)** is the only approved R2 production scope.
  Progressively implement and validate the 11 additional requirements. Deliver
  one production release only after final acceptance testing succeeds and the
  project owner explicitly authorises release under sections 17.1–17.3.
- **Scenario C** contains enhancements to consider individually after R2.
  No R3 scope or future release commitment has been approved.

[DL-37 Decision 6](project-management/DL-37-R2-DECISIONS.md) records the approved development roadmap.

## 17.1 Production promotion

Review known bugs and update documentation before selecting a candidate.
Suspend new development during final validation. Identify the validated
candidate commit and compare its application with the production PR. Promote
directly from `release-2` to `main` through that authorised PR without an
intermediate release branch. Successful Test deployment grants no authority
to promote. Keep the process primarily manual. Technical checks may be
automated. The owner may explicitly delegate merge execution and tag or
release creation.

## 17.2 Versioning

Preserve GitHub Release 1 and its tag `v1.0` unchanged. On 12 December 2026,
the tag and `main` both identified `e83cc46ac361cdcecac81a3f5673e47e50468453`.
While Production remains unchanged, no extra R1 tag or permanent R1 maintenance
branch is needed. Reconfirm the last stable version before R2 promotion.

Start R2 Production at `v2.0.0`. Use `vMAJOR.MINOR.PATCH` for major or
incompatible changes, compatible new functionality and compatible fixes,
respectively. Identify Test deployments by GitHub commit without requiring
individual Test tags.

## 17.3 Release checklist

All applicable checks are mandatory. Migration steps apply only when required.
If a check fails, stop until resolved or the approved rollback is executed.

### Phase 1 — Release readiness

- [ ] Verify all requirements included in the release.
- [ ] Temporarily suspend new development.
- [ ] Complete final application testing on Cloudflare.
- [ ] Test applicable migration, backup and recovery procedures using test data.
- [ ] Identify the approved release candidate commit.

### Phase 2 — Production preparation

- [ ] Confirm the last stable production version is tagged.
- [ ] Export and safeguard existing library data.
- [ ] Prepare applicable migration and rollback procedures.
- [ ] Review the production pull request against the validated release candidate.
- [ ] Obtain explicit project-owner authorization.

### Phase 3 — Deployment

- [ ] Merge the authorized pull request into "main".
- [ ] Confirm successful GitHub Pages deployment.
- [ ] Confirm the correct application version is served, including when opening the installed PWA.

### Phase 4 — Production validation

- [ ] Perform essential application checks.
- [ ] Perform controlled data migration where required under DL-4.
- [ ] Validate data integrity and essential functionality.
- [ ] Create the production version tag and GitHub Release for the deployed commit.
- [ ] Confirm release completion and resume development.

## 17.4 Release documentation

Jira tracks release planning, scope, requirement verification and execution.
GitHub holds the reusable checklist, detailed requirements, architecture,
released code and release notes. Record scope, test status, known limitations
and data considerations for each important release. Each successful production release requires
a version tag and associated GitHub Release. Codex may draft notes. Obtain
owner approval before publication. Omit inapplicable template sections.

```markdown
# Release <version>
## Release overview
## New functionality and improvements
## Bug fixes
## Data migration and compatibility
## Known limitations
## Backup and recovery references
## Jira and GitHub references
```

## 17.5 Recovery strategy

The owner selects and authorises recovery. Never roll back or restore data
automatically. Weigh severity, data integrity risk, workarounds, time to a
safe fix and previous-version compatibility. No fixed recovery times or
severity classes are required. Prefer fixing forward for non-critical issues.
Consider rollback for serious defects when a timely safe fix is impractical.
Once the new application is operational and data has evolved, prefer a safe
fix forward even for serious defects whenever feasible.

**Protect data first.** Stop affected operations, including synchronisation
where needed. Safeguard the latest library by export or independent backup
where safely possible. Preserve new and edited records. The pre-migration
dataset alone may be insufficient. Check the previous version against current
local and cloud data. Retain compatible data. If compatibility is uncertain
or fails, stop and assess fixing forward or a separate recovery or conversion
procedure under section 15. Obtain explicit authorisation before restoring,
deleting or converting data.

Restore stable code through a recovery PR from a temporary branch based on
`main`, excluding unreleased work. Preserve history, protections and all tags,
including the faulty release tag. Never force-push `main` or switch the Pages
deployment branch. Do not automatically merge recovery into `release-2`.
Resume normal operations only after successful recovery validation.

## 17.6 Rollback checklist

Complete all mandatory phases for an authorised rollback.

### Phase 1 — Assessment

- [ ] Record the production defect in Jira.
- [ ] Stop affected operations where necessary.
- [ ] Assess rollback versus fix forward.
- [ ] Identify the last stable application version.

### Phase 2 — Safety and preparation

- [ ] Safeguard the latest available library data.
- [ ] Validate data compatibility.
- [ ] Prepare a temporary recovery branch from "main".
- [ ] Restore the previous stable application code on the recovery branch.
- [ ] Validate the restored application in a safe preview environment using test data.
- [ ] Review the recovery pull request and obtain explicit authorization.

### Phase 3 — Rollback execution

- [ ] Merge the authorized recovery pull request into "main".
- [ ] Confirm successful GitHub Pages deployment.
- [ ] Confirm the correct application version is served, including the installed PWA.

### Phase 4 — Recovery validation

- [ ] Validate essential application functionality.
- [ ] Validate library data integrity.
- [ ] Record the rollback outcome in Jira and GitHub release documentation.
- [ ] Assess implications for "release-2" and subsequent development.
- [ ] Delete the temporary recovery branch after confirming successful recovery.

---

# 18. Retrospective and Continuous Improvement

After significant development phases or releases, review:

- What worked well?
- What did not work?
- Where did the workflow create unnecessary effort?
- Where did AI assistance help?
- Where did AI assistance create problems?
- Were requirements sufficiently clear?
- Were decisions recorded?
- Were tests sufficient?
- Was the environment strategy adequate?
- Was data protected?
- What should change for the next iteration?

The results are classified as:

```text
Observation
    │
    ▼
Learning
    │
    ├── Project-specific improvement
    │
    └── Generalizable improvement
                │
                ▼
       AI Development Playbook
```

---

# 19. Traceability Model

The project should maintain traceability across the lifecycle.

```text
Epic
  │
  ├── Requirement / Feature
  │       │
  │       ├── Decision
  │       │
  │       ├── Task
  │       │
  │       ├── Build
  │       │
  │       └── Bug
  │
  ▼
Release
```

A useful relationship is:

```text
Why?
Requirement

Why this approach?
Decision

What work?
Task

What went wrong?
Bug

What was delivered?
Release

How is it implemented?
GitHub / Architecture Documentation
```

---

# 20. Separation Between Project Knowledge and Methodology

Not every project observation should become a universal development rule.

The following distinction should be maintained:

| Type | Destination |
|---|---|
| Project requirement | Jira for tracking and GitHub for specifications |
| Project decision | Jira |
| Project architecture | GitHub |
| Project workflow | `PROJECT_WORKFLOW.md` |
| Project-specific learning | Project learning documentation |
| General development learning | AI Development Playbook |
| Reusable methodology | AI Development Playbook |
| Source code | GitHub |
| Working discussion | ChatGPT |

The AI Development Playbook should therefore evolve through evidence from real projects rather than being treated as a fixed set of rules.

---

# 21. Practical Operating Model

For day-to-day work, the workflow can be simplified to:

```text
             ┌──────────────────┐
             │      Jira        │
             │ Requirements     │
             │ Decisions        │
             │ Tasks / Bugs     │
             └────────┬─────────┘
                      │
                      ▼
             ┌──────────────────┐
             │    ChatGPT       │
             │ Think / Analyse  │
             │ Design / Coach   │
             └────────┬─────────┘
                      │
                      ▼
             ┌──────────────────┐
             │ Codex Cloud/CLI  │
             │ Implement        │
             │ Test / Inspect   │
             └────────┬─────────┘
                      │
                      ▼
             ┌──────────────────┐
             │     GitHub       │
             │ Code / PR / Tag  │
             │ Docs / Release   │
             └────────┬─────────┘
                      │
                      ▼
             ┌──────────────────┐
             │   Test / QA      │
             └────────┬─────────┘
                      │
                      ▼
             ┌──────────────────┐
             │   Production     │
             └────────┬─────────┘
                      │
                      ▼
                 Learning
                      │
                      ▼
             AI Development
                Playbook
```

---

# 22. Golden Rules

The following rules summarize the workflow.

1. **Do not let important project knowledge live only in a ChatGPT conversation.**
2. **Define requirements before asking an AI coding agent to implement them.**
3. **Record important decisions explicitly.**
4. **Use Jira to manage project work and status.**
5. **Use GitHub to manage code, versions and stable documentation.**
6. **Use ChatGPT for thinking, analysis, coaching and design.**
7. **Use coding agents for controlled implementation.**
8. **Keep implementation scope focused.**
9. **Test before releasing.**
10. **Protect production data.**
11. **Define development, test and production environments explicitly.**
12. **Treat bugs as managed work, not merely notes.**
13. **Keep project-specific decisions separate from reusable methodology.**
14. **Convert valuable experience into explicit learning.**
15. **Convert generalizable learning into methodology.**
16. **Continuously improve the workflow based on real project experience.**
17. **A project should remain understandable even when individual AI conversations are no longer available.**

---

# 23. Relationship to the AI Development Playbook

This document describes how the Digital Library project applies the development methodology.

The **AI Development Playbook** contains the reusable principles and practices that can be applied across projects.

The relationship is:

```text
AI Development Playbook
        │
        │ reusable methodology
        ▼
Project Workflow
        │
        │ applied to Digital Library
        ▼
Digital Library Project Execution
        │
        ▼
Experience / Learning
        │
        ▼
AI Development Playbook
```

The playbook should therefore evolve through continuous feedback from real project experience.

This creates a learning cycle in which each project contributes to improving the development methodology used by future projects.