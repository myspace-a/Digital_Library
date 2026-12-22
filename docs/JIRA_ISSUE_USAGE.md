# Jira Issue Usage Rules

**Project:** Digital Library R2  
**Jira project:** Digital-Library (`DL`)  
**Related decision:** [DL-6 — Define Jira Workflow and Issue-Type Usage](https://myspace-a.atlassian.net/browse/DL-6)

## 1. Purpose and scope

This document defines how Jira issue types are used in Digital Library R2, how issues are related, and which fields and workflows apply.

Jira is the project's **project-management system of record**. GitHub is the **source of truth for source code and stable project documentation**, including the detailed requirements specification.

These rules reflect the decisions recorded under DL-6. The GitHub branching, pull-request and commit process is handled separately under DL-7 and is intentionally outside this document's scope.

## 2. Issue types: when to use each

| Issue type | Purpose | When to create one |
|---|---|---|
| **Decision** | Records an important project decision and its rationale. | When a project, architecture, workflow or technical choice needs to be discussed, agreed and recorded. |
| **Feature** | Represents a high-level product capability or coherent area of functionality. | When grouping related requirements under a broader capability. |
| **Requirement** | Defines a specific expected product behaviour or capability. | For an original R1 requirement or a new enhancement that needs to be tracked, refined or implemented. |
| **Task** | Tracks implementation or another concrete piece of work. | When there is a specific action to perform, normally to implement an approved Requirement. |
| **Bug** | Tracks incorrect or unexpected application behaviour. | When an existing feature or requirement does not work as expected. |

Epics group major project areas. The current planning structure is **Epic → Feature**. Story and Subtask are not part of the current working convention.

## 3. Issue relationships

Use Jira's **Parent** relationship only for the Epic → Feature hierarchy. Use **Relates to** for the other associations below.

| Issue | Link to | Relationship | Rule |
|---|---|---|---|
| Feature | Its Epic | Parent | Each Feature belongs under the relevant Epic. |
| Requirement | Its Feature | Relates to | Associate the Requirement with the Feature it contributes to. |
| Task | Requirement being implemented | Relates to | Link implementation work to the Requirement it delivers. |
| Bug | Affected Requirement | Relates to | Link to the affected Requirement when one exists and is relevant. |
| Decision | Related project issue(s) | Relates to | Add links when they help explain the decision's scope or impact. |

Do not create unnecessary links. A Task or Bug does not need a direct link to the Feature if its related Requirement already identifies that Feature.

The resulting traceability is:

```text
Epic
  └── Feature
        ├── Requirement RQ-001
        │     ├── Task
        │     └── Bug (when applicable)
        └── Requirement RQ-002

Decision ── Relates to relevant project issue(s), when useful
```

## 4. Requirement conventions

### 4.1 Requirement IDs

- Every Requirement has a unique, permanent, project-wide ID: `RQ-001`, `RQ-002`, etc.
- Do not add a `DL-` prefix; the Jira project already identifies the project.
- Use one sequence across the project.
- Never reuse an ID, including when a Requirement is rejected or becomes obsolete.
- IDs do not encode Feature, release, origin or status.
- If a Requirement is substantially changed or split, preserve traceability to the original ID.

### 4.2 Requirement fields

| Field | Rule |
|---|---|
| **Summary** | Required. Use a concise statement of the requirement. |
| **Requirement ID** | Required. Unique ID in the `RQ-###` sequence. |
| **Fix Version/s** | Target release: R1, R2 or R3, when known. Leave blank when no target release has been assigned. |
| **Maturity** | Select Not Implemented, Implemented or Verified. |
| **GitHub Specification** | After publication and separate owner authorisation, link to the permanent section anchor in the Feature file on `release-2` (for example, `#rq-001`). |
| **Description** | Optional in Jira. The detailed, authoritative requirement text is maintained in the GitHub requirements document. |

Do not use a separate Origin field to distinguish R1 requirements from new requirements. Use the target release and maturity to track the relevant delivery context. An R1 requirement being implemented does not automatically mean it is implemented or verified for R2.

### 4.3 Requirement lifecycle

| Status | Meaning |
|---|---|
| **Backlog** | Identified, but not currently being refined. |
| **Refining** | Being discussed or clarified. |
| **Approved** | Agreed and ready for implementation. |
| **Done** | Requirement work is complete. |
| **Rejected** | Considered and explicitly not accepted. Exceptional terminal status. |
| **Obsolete** | No longer relevant. Exceptional terminal status. |

The usual path is:

```text
Backlog → Refining → Approved → Done
```

Additional agreed paths:

- A clear requirement may move directly from **Backlog** to **Approved**.
- **Refining** may return to **Backlog** if it is not selected for the current release.
- **Approved** may return to **Refining** if clarification is needed.
- **Rejected** and **Obsolete** are exceptional terminal outcomes.

A requirement intended for a later release can remain approved with its target release set accordingly; a separate “Deferred” status is not needed.

### 4.4 Requirement status versus maturity

These are separate concepts:

- **Status** tracks the requirement's definition and approval lifecycle.
- **Maturity** tracks implementation progress:
  - **Not Implemented**
  - **Implemented**
  - **Verified**

Do not add In Development, Implemented or Verified as Requirement workflow statuses. Implementation work is tracked through linked Tasks and their workflow.

## 5. Task conventions

Reuse an existing issue when it covers the work. Create a Task for a distinct
actionable outcome. A roadmap package can involve several Tasks. A planning
row or a working session alone does not require one.

| Field | Rule |
|---|---|
| **Summary** | Required. |
| **Description** | Optional in Jira, but should explain the work. |
| **Assignee** | Optional. |
| **Priority** | Optional. |
| **Related Requirement** | Link each relevant Requirement using **Relates to**. |
| **Work package** | Use the existing Task field for the applicable roadmap ID (for example, P01). Confirm the value can be set on first use. |

A Task normally implements an approved Requirement. If the work is not associated with a Requirement, a direct Requirement link is not applicable.

### Task workflow

```text
To Do → In Progress → In Review → Done
```

## 6. Bug conventions

Use a Bug when application behaviour is incorrect or unexpected.

| Field | Rule |
|---|---|
| **Summary** | Required. |
| **Description** | Optional in Jira, but should explain the problem and relevant details. |
| **Steps to reproduce** | Optional. |
| **Priority** | Optional. |
| **Related Requirement** | Link using **Relates to** when an affected Requirement is applicable. |

Description can include expected behaviour, actual behaviour, reproduction details, environment and evidence as useful. Separate Expected Result and Actual Result fields are not required.

### Bug workflow

```text
To Do → In Progress → In Review → Done
```

## 7. Decision conventions

Use a Decision issue when a significant project choice needs explicit discussion, agreement and traceability.

A Decision should capture, as appropriate:

- Context or problem.
- Decision required.
- Alternatives considered.
- Agreed decision.
- Rationale.
- Consequences and follow-up actions.
- Related Jira issues.

Link the Decision to relevant project issues using **Relates to** when this improves traceability. A link is not required when there is no useful related issue.

## 8. Workflow summary

| Issue type | Workflow / lifecycle |
|---|---|
| **Requirement** | Backlog → Refining → Approved → Done; Rejected and Obsolete are exceptional terminal statuses. |
| **Task** | To Do → In Progress → In Review → Done. |
| **Bug** | To Do → In Progress → In Review → Done. |
| **Decision** | Uses its configured Jira decision workflow. |
| **Feature** | Uses its configured Jira feature workflow; its parent is the relevant Epic. |

Requirement status, Requirement maturity, and Task/Bug status must not be confused:

| Concept | What it tracks |
|---|---|
| Requirement status | Definition and approval lifecycle. |
| Requirement maturity | Not Implemented, Implemented or Verified. |
| Task/Bug status | Progress of the implementation or corrective work. |

## 9. Sources of truth and update process

| Information | System of record |
|---|---|
| Issue tracking, relationships, statuses and priorities | Jira |
| Requirement IDs, scope allocation (Fix Version/s) and maturity | Jira |
| Detailed behaviour and acceptance criteria | GitHub [R2 specifications](requirements/r2/README.md) |
| Source code, branches, commits and releases | GitHub |
| Milestone results | Link from Jira to the [sanitised GitHub record](PROJECT_WORKFLOW.md#16-testing-workflow). Keep sensitive evidence private. |
| Working discussion and refinement | Dedicated ChatGPT discussions, with outcomes transferred to Jira/GitHub |

Refine one Feature at a time under [DL-37](https://myspace-a.atlassian.net/browse/DL-37).

1. Select related Requirement IDs and check their scope, dependencies and applicable decisions.
2. Refine the behaviour and agree how to assess it. Prepare the Feature sections and matching Jira changes together, preserving IDs and lowercase anchors.
3. Obtain explicit project-owner approval before publication. This includes any wording change that affects behaviour or what counts as passing.
4. Publish the coordinated updates under the [project workflow](PROJECT_WORKFLOW.md), observing the separate authorisation for GitHub Specification links.
5. Check both systems against the approved changes. Confirm the ID, issue key, Feature, allocation and specification target agree and that the link opens the correct section.

---

*This document records the Jira issue-usage conventions agreed in DL-6. Changes to these conventions should be discussed and recorded through the project's Jira decision process.*
