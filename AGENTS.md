# Digital Library R2 agent instructions

## Purpose and scope

These instructions apply to documentation and implementation work throughout
this repository in authorised sessions, including Codex Cloud and CLI. The project owner approves
product, architecture and project decisions. ChatGPT supports analysis and
review. Agents carry out controlled repository changes.

## Authoritative project references

Jira project `DL` records work, decisions, requirement IDs, status and maturity.
GitHub is authoritative for code, detailed specifications and stable documentation.

- Consult the [project workflow](docs/PROJECT_WORKFLOW.md) for responsibilities,
  environments, testing and release guidance, especially sections 12–17.
- Use the [Jira issue rules](docs/JIRA_ISSUE_USAGE.md) for traceability,
  approval status and the distinction between implementation and verification.
- Use the [R1 requirements](docs/reference/r1/R1_REQUIREMENTS.md) only for
  historical context. Confirm R2 scope against approved R2 requirements and
  decisions. Do not infer missing requirement IDs.
- Read the [migration strategy](docs/architecture/Data%20Migration%20strategy.md)
  (DL-4) before changing R1 import, validation or recovery.
- Read the [backup strategy](docs/architecture/Back%20up%20strategy.md)
  (DL-5) before changing backup or restore. Distinguish agreed requirements
  from open technical feasibility checks.
- Consult [learnings and retrospective](docs/DIGITAL_LIBRARY_LEARNINGS_AND_RETROSPECTIVE.md)
  for past risks and lessons. A lesson alone does not grant approval.

## Before starting a task

- Read the task and applicable references. Work from recorded information
  without assuming access to previous ChatGPT conversations.
- Verify the repository, intended base branch and working tree. Inspect the
  relevant files and current behaviour before editing.
- Identify approved requirements, decisions, acceptance criteria, dependencies,
  gaps and conflicts. Keep supplied Jira keys and `RQ-###` IDs distinct.
- If Jira is unavailable, use the task and repository evidence and report what
  could not be confirmed. Ask the owner before proceeding with work that
  depends on missing essential information or a significant unresolved decision.

## Scope and decision boundaries

- Limit each change to the requested, approved scope. Preserve unrelated
  behaviour, documentation and existing user changes.
- Make routine implementation choices within scope and report material
  assumptions. Do not redefine requirements or decide architecture independently.
- Prefer simple, maintainable solutions consistent with nearby files. Avoid
  unnecessary dependencies, refactoring and formatting changes.
- Report additional opportunities separately for approval.

Apply [the working method](docs/PROJECT_WORKFLOW.md#43-chatgpt) in every role.
Group consequential choices for owner review (L1–L2). Resolve reversible
details and run authorised checks (L3–L4) without serial approval requests.
Verify the actual inputs, permissions and revision. A chat reference or
isolated approval cannot establish scope.

## Documentation changes

- Update the authoritative document instead of creating duplicates. Preserve
  approved decisions, historical context, terminology and requirement IDs.
- Use English and Markdown where appropriate. Label proposals clearly and
  verify relative links, filenames and cross-references.
- Keep documentation-only changes out of application code and configuration.

## Implementation changes

- Follow approved requirements and architecture. Keep changes proportionate
  and compatible with the approved environments, browsers and Android PWA.
- Assess error handling, offline behaviour, data integrity and regression risks.
  Add or update relevant tests where appropriate.
- Justify any significant change to the stack, dependencies or architectural
  patterns and obtain approval before introducing it.

## Data protection and environment safety

- Follow approved storage (DL-3), synchronisation (DL-14), migration and
  backup/recovery specifications. Check the linked architecture records and
  confirm any missing decisions before changing affected behaviour.
- Keep development, test and production separate. Protect real libraries and
  production data. Use synthetic or appropriately isolated test data.
- Never commit credentials, tokens, private library data or sensitive information.
- Identify potentially destructive operations, explain affected data and
  recovery options, and obtain explicit authorisation before proceeding.
- Preserve recovery mechanisms. Plan and verify user-data restoration separately
  from application rollback. Reverting code does not restore a library.

## Git and release management

- Follow [PROJECT_WORKFLOW.md](docs/PROJECT_WORKFLOW.md) sections 12–17
  (DL-7). Verify the repository, explicit target branch and applicable rules.
- Choose direct low-risk work on `release-2` or a temporary branch according
  to approved scope, complexity and risk (section 13). Branch production
  recovery from `main` and exclude unreleased development changes.
- Keep unrelated work separate. Include applicable Jira keys and requirement
  IDs in change descriptions. Report unresolved decisions, conflicts and
  validation limitations.
- Before remote branch creation, push or PR, apply section 14.1 even for
  documentation. Check triggers and the complete published output. Stop
  before publication if safeguards or required permissions are missing.
- Require explicit project-owner authorisation before every PR merge. Never
  commit directly to `main`, force-push or delete either permanent branch.
  Obtain explicit authorisation before destructive Git operations.
- Never independently authorise production releases or rollbacks. Deploy,
  create tags or publish releases only with explicit owner authorisation.
  Treat data recovery as a separate, explicitly authorised operation
  (sections 15 and 17.5–17.6).

## Validation and testing

- Select checks against the task's acceptance criteria. Inspect the current
  checkout for applicable build, lint and test commands and run them where
  available. Document only commands confirmed to exist and apply.
- For documentation, check consistency, links and the complete diff against
  the intended base. For the HTML, CSS and JavaScript PWA, exercise affected
  flows in a browser and check offline reloads when caching changes.
- Correct in-scope findings and rerun affected checks. Provide the exact
  revision, diff and evidence for independent review against approved scope.
- Report observed results, including failures and checks omitted or blocked
  with reasons. Never claim a pass without evidence. Distinguish implementation
  completion from verification and owner acceptance.

## Completion report

Summarise the following where applicable.

- Work completed, files created or changed, Jira keys and requirement IDs.
- Validation performed, results and any checks that could not run and why.
- Material assumptions, implementation decisions, limitations and remaining risks.
- Blockers, unresolved questions and recommended follow-up.
- Branch, commit and pull request details.

Do not update Jira, change requirement maturity or declare a release ready
without explicit authorisation.
