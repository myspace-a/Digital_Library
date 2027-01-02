# Digital Library --- Learnings & Retrospective

**Document status:** P02 evaluated, working method approved\
**Last updated:** 2026-12-29\
**Purpose:** Capture project learnings, reflect on what worked and what
did not, and build a reusable approach for future AI-assisted software
projects.

------------------------------------------------------------------------

## 1. Purpose and scope

This document is the evolving record of lessons learned while developing
the Digital Library project.

It has two complementary goals:

1.  Improve the Digital Library project itself by identifying process,
    architecture, documentation, development, and testing improvements.
2.  Build reusable knowledge that can make future AI-assisted
    development projects more effective.

Not every observation should become a general rule. Each learning should
be classified as either:

-   **Project-specific:** relevant mainly to Digital Library.
-   **Reusable:** likely to help in other software projects.
-   **Needs validation:** a useful hypothesis that should be tested
    through further experience.

This document records learnings and retrospective conclusions. Formal
project requirements and approved project decisions remain in their
designated project documentation and Jira issues.

------------------------------------------------------------------------

## 2. Working approach for capturing learnings

When a new experience is brought into the Learning & Retrospective
discussion, use this sequence:

1.  **Describe the experience:** What happened? In which project
    activity or decision?
2.  **Identify the learning:** What did the experience reveal?
3.  **Challenge the conclusion:** What might have been overlooked? Are
    there alternative explanations?
4.  **Classify the learning:** Project-specific, reusable, or needs
    validation.
5.  **Identify follow-up actions:** Does it require a project decision,
    Jira update, documentation change, or workflow adjustment?
6.  **Update this document:** Record the lesson in a concise, actionable
    form.

A learning should not automatically become a project requirement or a
formal methodology rule. First establish what the experience actually
demonstrates.

------------------------------------------------------------------------

## 3. Initial learnings

The following baseline lessons have been identified from the project
work and earlier learning discussions. They are initial observations and
can be refined as the project progresses.

### 3.1 AI collaboration and chat organization

**Learning:** Separate conversations by responsibility and purpose.

Using dedicated conversations for requirements and product architecture,
project coaching, decision-making, and implementation helps reduce role
confusion.

**Practical implication:** - Give each conversation a clearly defined
responsibility. - State what the conversation is allowed and not allowed
to do. - Keep implementation work separate from requirements decisions
and technical coaching when that separation is useful. - Provide the
relevant project context and reference documents when starting a new
conversation.

**Classification:** Reusable.

**Learning:** Check which repository operations each AI tool can perform
before assigning analysis and execution.

During Codex Cloud adoption, the project owner confirmed that ChatGPT
could read repository content through its GitHub integration. GitHub
access did not guarantee write permission. An attempted write was
rejected, and Codex Cloud subsequently updated project documentation.

**Practical implications:**

-   Use ChatGPT for analysis, requirements refinement, decision
    discussions and review. Use an authorized coding agent for
    controlled repository changes.
-   Check actual permissions against the operation each task requires.
    Keep significant decisions, merges and production releases under
    project-owner control.

**Potential methodology improvement:** Define each tool's role and
verify its capabilities before designing the workflow.

**Classification:** Reusable.

**Learning:** Make each ChatGPT-to-Codex handover self-contained.
The receiving agent may have no access to earlier conversations or
unrelated tasks.

**Practical implications:**

-   Recommend a new task or a follow-up. Supply a meaningful title,
    relevant Jira keys and requirement IDs, the objective, repository
    and target branch.
-   Reference approved requirements, decisions and relevant documents.
    Describe the scope, constraints, dependencies and acceptance criteria.
-   Specify validation, delivery and completion report expectations.
    Refer to [AGENTS.md](../AGENTS.md) for standing instructions.

**Potential methodology improvement:** Treat the execution prompt as a
deliverable. Check whether an agent could act on it using only the
prompt and the sources it identifies.

**Classification:** Reusable.

### 3.2 Documentation as a source of truth

**Learning:** Project documentation should be maintained in a stable,
version-controlled location.

Chat history is useful for discussion, but it should not be the only
place where important project knowledge, approved decisions, or workflow
instructions exist.

**Practical implication:** - Keep authoritative project documentation in
the GitHub repository. - Make document purpose and status clear. -
Update documentation when decisions or project structure change. - Avoid
leaving obsolete documents or conflicting versions where they can
mislead future work. - Treat chat summaries as working context, not
automatically as the authoritative specification.

**Classification:** Reusable.

**Learning:** Maintain each AI instruction where it applies.

As ChatGPT Project instructions approached the character limit, we
kept high-level responsibilities and references there, documented
operating procedures in [PROJECT_WORKFLOW.md](PROJECT_WORKFLOW.md)
and used [AGENTS.md](../AGENTS.md) for persistent execution instructions.

**Practical implications:**

-   Keep Project instructions concise. Change procedures in their
    version-controlled source and link to authoritative requirements
    and architecture documents instead of copying them into prompts.
-   Explicitly ask the tool to consult the relevant sources. A reference
    alone does not establish that the tool retrieved or followed them.

**Potential methodology improvement:** Separate high-level guidance,
project procedures and repository instructions from the details that
belong only in a task prompt.

**Classification:** Reusable.

**Learning (L-016)** — Decide where an important AI-generated document
will live and how it will be revised and archived when you create it.
Keep one stable master, distinguish working copies and validate each revision.

**Observation** — During [DL-37](https://myspace-a.atlassian.net/browse/DL-37)
Decisions 4 and 6, ChatGPT, Dot and Codex helped prepare and revise Word
and Excel deliverables. Revisions saved as separate files across conversations,
tools and storage locations left multiple copies in ChatGPT Library.

Finding the latest approved version took extra reconciliation work. An
editor could start from an obsolete copy, or a reference could lead to a
superseded file. Either could leave supporting analysis inconsistent with
approved decisions and specifications.

**Digital Library application** — The owner identified and validated four
masters, moved them to the private Google Drive folder **Digital Library Project**
and verified the transfers with SHA-256 checksums. Jira DL-37 holds the
controlled links. The GitHub decision record and package guide now cite the
files through Jira. ChatGPT Library holds working copies and historical
archives, including eight historical, duplicate or superseded files archived
under `Digital Library/Archive/DL-37/`. Follow the
[Office revision procedure](PROJECT_WORKFLOW.md#revising-an-office-master)
for future changes.

**Future projects** — Consider agreeing on document ownership, storage,
revision and archival rules at project initialisation. This is a candidate
for future AI Development Playbook review. Wider adoption remains open.

**Classification** — Reusable.

### 3.3 Project management and decision traceability

**Learning:** Distinguish requirements, decisions, open questions,
tasks, and bugs.

These items serve different purposes. Mixing them makes it harder to
understand what has been approved, what remains unresolved, and what
needs implementation.

**Practical implication:** - Use requirements documentation for expected
product behaviour. - Record important decisions and their rationale. -
Track implementation work and progress in Jira. - Keep unresolved
questions visible until they are answered. - Reflect material changes
consistently across Jira and GitHub.

**Classification:** Reusable.

### 3.4 Development workflow and Git

**Learning:** Use a controlled branch and review workflow rather than
making every change directly on the production branch.

During [DL-7](https://myspace-a.atlassian.net/browse/DL-7) planning,
we identified a trade-off for solo development. A separate branch and
pull request for every small edit can add overhead with little reduction
in risk. Selective branching can keep routine work simple while giving
riskier changes closer review.

**Practical implications:**

-   Assess complexity and risk before choosing how to work. Simple,
    low-risk changes can go directly to the development branch.
-   Isolate significant, complex or risky work on appropriately named
    temporary branches. Review changes, complete relevant checks and
    tests, and obtain explicit owner authorization before merging.
-   Keep the production branch stable with stronger protections.
    Production promotion requires explicit owner authorization.
-   Keep project documentation aligned with the repository and workflow.

**Potential methodology improvement:** Choose a branching model for each
project based on team size, development complexity and operational risk.
Consider what each additional review step protects.

**Classification:** Reusable.

**Learning:** A Codex environment, task, Jira issue, ChatGPT
conversation and Git branch serve different purposes. They need no
one-to-one mapping.

One early Codex Cloud task covered creating AGENTS.md, reorganizing
historical references, moving another historical document and updating
this retrospective. In hindsight, three work packages would have made
sense, with the extra move as a follow-up to the reorganization.
We found no evidence that grouping the work caused a repository defect.

**Practical implications:**

-   Default to one dedicated Codex Cloud environment per project. Add
    another only for distinct technical, dependency or security needs.
-   Use one task per independently reviewable work package. Keep related
    corrections, refinements and approved extensions together. Separate
    independent deliverables or work needing different review controls.
-   Identify earlier tasks and merges the work depends on. Choose branches
    and review controls by complexity and risk, independently of task count.

**Potential methodology improvement:** Review future tasks against
section 4.4 of [PROJECT_WORKFLOW.md](PROJECT_WORKFLOW.md). Check whether
reviewers can assess each deliverable without losing context or adding
unnecessary administration by splitting related work.

**Classification:** Reusable. Review effectiveness through further
practical experience.

### 3.5 Testing and quality assurance

**Learning:** Testing should be planned as part of feature delivery, not
left until the end.

**Practical implication:** - Define acceptance criteria before
implementation. - Prepare test scenarios for the expected behaviour. -
Test the changed feature and relevant existing functionality (regression
testing). - Include realistic user workflows, not only isolated
technical checks. - Record known limitations and issues that were not
introduced by the current change.

**Classification:** Reusable.

**Learning:** Distinguish an agent's completion report from independent
verification.

After Codex updated PROJECT_WORKFLOW.md, ChatGPT retrieved the file
from GitHub and checked the relevant sections against the request.
This confirmed the expected edits. Reading one file could not establish
whether unrelated files had also changed.

**Practical implications:**

-   Compare the result with the instructions and acceptance criteria.
    Inspect the changed files and full Git diff where available. Scale
    review effort to complexity and risk.
-   Separate tests reported by the agent from independently confirmed
    results. Record limits on the review, omissions, unrelated changes
    and remaining risks.
-   Track implementation completion, acceptance and requirement
    verification separately.

**Potential methodology improvement:** State what each review checked,
which evidence supports its conclusions and what remains unverified.

**Classification:** Reusable.

### 3.6 Architecture and operational concerns

**Learning:** Important operational concerns should be considered early,
rather than treated as details to solve after implementation.

Examples include data persistence, backup and restore, deployment, PWA
behaviour, and the separation of development, test, and production
environments.

**Practical implication:** - Identify where data lives and how it is
protected. - Consider backup, restore, and migration behaviour. - Define
how changes move from development through testing to production. -
Include installation and update behaviour when building a PWA. -
Document architectural constraints and known limitations.

**Classification:** Reusable.

**Learning:** Application rollback and data recovery are separate concerns.

During DL-7 release planning, we identified a risk. After an upgrade,
people may add books or edit existing records, and the data model may
change. An older application may misread the current library. Restoring
a pre-upgrade backup could discard every edit made since the upgrade.
These are planning scenarios. Neither production rollback nor fixing
forward was tested as part of this decision.

**Practical implications:**

-   Prioritize data integrity over speed. Safeguard the latest user data
    and check the previous version against current local and cloud data.
-   Keep compatible data in place. If compatibility is uncertain, pause
    rollback and assess options. Restoring data needs separate approval.
-   As production data evolves, prefer fixing forward when a safe fix
    is feasible, especially if rollback puts newer records at risk.
-   Define and test both procedures with test data before release.

**Potential methodology improvement:** During release planning for projects
with valuable user data, coordinate separate procedures for rolling back
code and recovering data. Include a rehearsal with records added or
changed after migration.

**Classification:** Reusable.

### 3.7 Keeping project information aligned

**Learning:** Project information is distributed across conversations,
Jira, GitHub documentation, and source code. These sources can become
inconsistent if updates are not coordinated.

**Practical implication:** - Decide which system is authoritative for
each type of information. - After a material decision or implementation
milestone, update the relevant records. - Check that documentation
describes the current repository and workflow. - Avoid assuming that
updating one source automatically updates the others.

**Classification:** Reusable.

### 3.8 Separate project-specific knowledge from reusable methodology

**Learning:** A project retrospective should distinguish lessons that
apply only to the current project from lessons that can improve future
projects.

**Practical implication:** - Keep Digital Library-specific facts and
decisions in its project documentation. - Capture broadly applicable
process lessons in a reusable playbook or methodology. - Do not
generalize from a single experience without considering whether it is
repeatable.

**Classification:** Reusable.

------------------------------------------------------------------------

## 4. Environment strategy --- DL-2

### 4.1 Current Digital Library arrangement

The approved environment design for Digital Library is:

  Area          Selected approach
  ------------- ---------------------
  Development   Codex CLI / ChatGPT
  Test          Cloudflare Pages
  Production    GitHub Pages

The Cloudflare test deployment has been created:

<https://digital-library-d19.pages.dev/>

The test environment is intended to be publicly accessible. An installed
PWA is optional, and future cloud-based development is optional.

The production snapshot is expected to contain only non-sensitive
library information, such as the list of books read and whether a book
is owned.


### 4.2 R2 decision and future considerations

**R2 decision (approved):**

The selected hosting providers for Digital Library R2 are:

- Test environment: Cloudflare Pages.
- Production environment: GitHub Pages.

This separation is part of the approved R2 environment strategy.

**Learning for future projects:**

Consider using Cloudflare Pages for both test and production environments instead of automatically selecting different hosting providers.

Using the same provider does not mean combining the environments. Test and production should remain logically separated, with appropriate deployment controls, configuration and access rules.

**Key takeaway:**

Environment separation and hosting-provider selection are two distinct architectural decisions.

The environment strategy should define the purpose and separation of each environment first. Hosting providers should then be selected according to project needs.

**Classification:** Reusable learning, with the specific R2 provider selection remaining project-specific.


### 4.3 Practical implications for future projects

-   Decide what development, test, and production mean for the project.
-   Identify who can access each environment and what data it contains.
-   Define how a candidate release is deployed to test and promoted to
    production.
-   Choose hosting providers based on project needs; do not confuse a
    provider choice with the environment architecture.
-   Consider whether test and production need separate data, domains,
    access rules, or deployment controls.

------------------------------------------------------------------------

## 5. Retrospective topics to keep reviewing

As the project progresses, revisit these questions:

-   Were responsibilities between chats, tools, and people clear?
-   Was the authoritative documentation easy to identify?
-   Were requirements and decisions sufficiently precise before
    implementation?
-   Did Jira and GitHub remain aligned?
-   Did the development and review workflow prevent avoidable errors?
-   Were acceptance and regression tests adequate?
-   Were deployment and environment differences understood?
-   Were data protection, backup, restore, and migration needs
    considered?
-   Which activities were unnecessarily manual or repetitive?
-   Which lessons can be reused in another project?

### 5.1 P01 retrospective — book and shelf model

On 26 December 2026 the owner formally accepted P01 and closed
[DL-232](https://myspace-a.atlassian.net/browse/DL-232).
[PR #5](https://github.com/myspace-a/Digital_Library/pull/5) changed 18
documentation files and [merged into release-2](https://github.com/myspace-a/Digital_Library/commit/565d3629ab6b4c5129658d6a70ee5b5137ed2c7f).
Acceptance covered the eight approved decision groups (D1–D8) and contracts
in the [R2 book and shelf model](architecture/R2-BOOK-AND-SHELF-MODEL.md).
Application implementation and functional verification remained separate.

**What worked.** Dedicated architecture discussions gave the owner room
to test business rules against everyday use in a single-user, mainly
single-device library. Examples included multiple copies sharing an ISBN,
genre classification, Excel exchange, conflict reports and replacement
behaviour. Grouping related choices later in the discussions made it
easier to approve consequential decisions together and defer unnecessary
complexity.

**Owner observations.** Routine technical approvals and repeated alternatives
took time when one recommendation would have sufficed. Long conversations
mixed decisions, execution guidance, validation, corrections and project
administration. Manual transfers between tools, repeated reading and checks,
documentation revisions and more technical detail than the owner needed
added effort.

**Review evidence.** Independent review, owner sample checks and requirement
traceability helped investigate discrepancies before acceptance. The three
commits in PR #5 illustrate why the wording and the revision both matter.

-   **Confirmed corrections.** After the initial proposal,
    [5be47f4](https://github.com/myspace-a/Digital_Library/commit/5be47f4988f46ef73b36619da9cba76e3c80ec3e)
    already corrected the Feature specification. A lent-out copy still
    counts as owned (RQ-165). Lent-out and borrowed counts are separate
    (RQ-166).
-   **Further corrections.**
    [086e801](https://github.com/myspace-a/Digital_Library/commit/086e801ac94d45796733a52c947ed1f6b00779c3)
    clarified cover retrieval conditions (RQ-087), Excel validation and
    acknowledgement of omitted unknown columns (RQ-021–023), and coordination
    of protective backups for risky upgrades (RQ-049).
-   **Approved refinements and scope checks.** Review confirmed that users
    can inspect import conflicts before a bulk decision (RQ-026). It also
    confirmed safe shelf deletion or merging (RQ-109) and that RQ-078
    and RQ-195–197 remain outside R2.
-   **Possible revision mismatch.** The owner inspected `release-2` before
    merge. Its difference from the proposed revision may explain the apparent
    statistics discrepancy. The evidence establishes no single cause for
    rework, such as a prompt omission or an agent error.

DL-232 records final validation of all 155 R2 requirement mappings across
17 reviewed Feature specifications against Jira. No material discrepancy
was recorded at acceptance.

### 5.2 Lessons from P01

**L-017 — Product ownership and technical delegation.** Reserve material
product, architecture, scope, cost, data protection, recovery and release
decisions for the owner. Delegate routine, reversible technical choices
within approved limits. Escalate effects on user experience, business
rules, data integrity or recovery, security, privacy, service commitments,
cost, architectural flexibility, prior approvals or authority when material.

**L-018 — Consolidated decisions.** Recommend a coherent solution for
related choices. Explain material alternatives and trade-offs, seek
explicit approval for significant decisions together and separate a
question when its consequences warrant individual discussion.

**L-019 — Advance preparation and selective simulation.** Before substantial
owner sessions, map decisions, constraints, requirements, dependencies,
contradictions, likely questions for the owner, scenarios, acceptance
evidence and delivery risks. Simulate complex rules, dependencies or
failure cases selectively. Prefer repository evidence, prototypes or tests
when stronger. Share findings across tools and check whether preparation
actually helped.

**L-020 — Semantic consistency and change impact.** Before editing, identify
affected records and the expected business outcome. For complex changes,
map each approved rule to requirement IDs, Jira issues, GitHub specifications,
expected meaning and validation evidence. Matching IDs, titles, allocations
and links cannot show whether two counts should overlap. Check a concrete
example, such as lending out one owned copy and borrowing another.

**L-021 — Revision-aware validation.** Identify the current target branch,
temporary branch, PR head and exact commit reviewed. Check proposed changes
at that revision. After merge, confirm the accepted content at the merged
revision on the intended target branch. Use a targeted comparison when
it provides enough assurance.

**L-022 — AI responsibilities and context.** Prefer one primary package
conversation. Separate preparation, product and architecture decisions,
investigation, execution, independent review, coordination and learning
by responsibility. Add chats for specialist input, independence or context
management when useful. Hand over durable references, approvals, open
questions and next actions. Keep project records outside chat history
and offer deeper technical explanations on request.

**L-023 — Owner effort and delivery effectiveness.** Log active owner time
separately from AI execution, waiting, background preparation and total
elapsed time. Count approval requests, correction cycles and findings by
source. Check whether preparation reduces personal effort while preserving
acceptance quality, allowing for differences in complexity and missing baselines.

### 5.3 Owner-approved P02 pilot

[DL-236 — Pilot an improved AI-assisted working method for R2 work packages](https://myspace-a.atlassian.net/browse/DL-236)
originally approved Option C for P02 only. This section preserves the
pilot design and measures. Section 5.4 records the adoption decision.

The [package guide](project-management/R2-PACKAGE-GUIDE.md) defines the first
mobile interaction outcome as a smartphone journey from shelf selection
to a saved book with Italian and English labels. Test whether Dots preparation
and selective journey simulation help the UX specialist consolidate
recommendations, keep meaningful visual and behavioural choices with the
owner and reduce routine approvals. Independently verify the result against
approved choices.

#### Decision levels

| Level | Scope | How to proceed |
|---|---|---|
| 1 — Explicit owner decision | Material product or usability choices, scope, cost, privacy, security, data protection, destructive operations, production changes, significant irreversible architecture or exceptions to approvals | Present realistic alternatives, a recommendation and consequences for explicit approval. |
| 2 — Consolidated owner review | Related architecture or design choices with business or longer-term consequences | Recommend one solution with material alternatives and trade-offs. Seek group approval. |
| 3 — Delegated technical decisions | Routine implementation, naming, formatting, code organization and reversible choices under approved standards | The responsible agent chooses within authority and reports material assumptions and exceptions. |
| 4 — Routine execution and verification | Authorized inspection, traceability, link checks, comparisons, tests, evidence and discrepancy reporting | Proceed within existing authorization without repeated approvals. |

These levels grant no additional external permissions. Work depends on
verified capabilities, connections, permissions and explicit authorization.
The pilot assumes neither automatic communication between tools nor
unattended coordination. Jira changes, merges, deployments, spending and
destructive operations remain subject to existing controls.

#### Responsibilities

| Participant | P02 responsibility |
|---|---|
| Project owner | Direct the product, decide material trade-offs, accept risk, control scope and spending, authorize work and accept results. |
| Project Coaching chat | Track status, dependencies, readiness and priorities. Handle escalations and exceptions. |
| Dedicated specialist chat | Critique preparation from a business, architecture, UI/UX or QA perspective. Consolidate recommendations and clarify owner decisions. |
| Dots | Prepare requirements inventories, simulate selected scenarios, check dependencies and consistency, and assemble administrative evidence. Prepare upcoming work where beneficial. |
| Codex Cloud | Assess repository impact, investigate technical choices, handle implementation details, execute authorized documentation or implementation work, automate checks, correct errors and summarize evidence. |
| Codex CLI | Develop, debug, investigate environment-specific issues and run local checks where appropriate. |
| Independent reviewer | Inspect actual changes against approved business rules. Check risks, assumptions and limitations. |
| Learning and Retrospective chat | Evaluate effectiveness, record significant lessons and assess possible methodology improvements. |

**Package sequence.** Prepare sources and dependencies, identify constraints
and material decisions, then present a consolidated recommendation. Obtain
owner approval of decisions and boundaries. Delegate authorized work, have
the agent validate and correct it, then independently verify in proportion
to risk. Obtain owner acceptance, complete authorized project updates and
handover, and capture lessons and evaluation evidence. Simplify steps
already covered by decisions and authorization.

#### Evaluation after P02

| Measure | P01 reference | Pilot objective |
|---|---|---|
| Owner active effort | About five hours across ChatGPT and Codex, owner estimate | Explore a 40–60% reduction for comparable packages |
| Individual approval interactions | Not measured | Explore at least 60% reduction where measurable |
| Routine technical approval requests | Observed, unmeasured | Zero |
| Preventable corrective cycles | Multiple review iterations | At most one |
| Material discrepancies at acceptance | None recorded | Zero |
| Automated discrepancies detected | Not measured | Record actual findings |
| AI review discrepancies detected | Not measured | Record actual findings |
| Owner discrepancies detected | Sample review contributed to investigation | Record actual findings |
| Advance preparation usefulness | No comparable baseline | Assess practical value |

These are objectives. P01 was foundational architecture work and may have
required more effort than later packages. Its estimate cannot be projected
across R2. P02 differs in complexity and will provide an additional measured
baseline. Record owner time separately from AI execution. Preserve acceptance
quality and claim numerical improvements only with comparable measured data.

1.  Did advance preparation reduce owner active effort?
2.  Did the owner retain control and understanding of significant decisions?
3.  Should the working method be adopted, modified or discontinued?

------------------------------------------------------------------------

### 5.4 P02 evaluation and owner decision — 29 December 2026

The owner approved **Option B, adopt with improvements**, following
[DL-237](https://myspace-a.atlassian.net/browse/DL-237) and
[PR #7](https://github.com/myspace-a/Digital_Library/pull/7). See
[workflow sections 4, 7 and 14](PROJECT_WORKFLOW.md) for operating rules.

Owner estimates were 45, at most 15, 15 and about 70 active minutes across
P02.1–4. About 145 minutes versus 300 for P01 suggests a 52% reduction,
within the indicative range. Different deliverables prevent attribution or
extrapolation. About 40 minutes included both transfer and deployment checks.
Their split and total AI waiting time are unknown.

Three consolidated design stages and final acceptance kept meaningful
choices with the owner. No routine technical approvals were reported through
B8. The 60% reduction in interactions cannot be scored without a P01 count.
Neither the one-cycle correction target nor complete counts of automated,
AI and owner findings can be scored. Independent checks covered 83 entries,
163 references and 15 Jira updates. No material design or documentation
discrepancy remained at acceptance. Functional verification is separate.

- **L-024 — Approval effort.** The retrospective itself repeated P01's
  serial reviews. Group by owner impact, delegate routine details and
  preserve the reason for material decisions.
- **L-025 — Realistic review.** The 1,000-book simulation exposed lost
  scrolling context. Phone review removed a redundant menu. Both were
  productive refinements. Compare prototypes with earlier approved behaviour
  before review, as B8 had to reunite browsing and entry. The Dots checklist
  helped, but seven transcripts were unavailable and time saved is unknown.
- **L-026 — Handover evidence.** Early messages were available in one
  session while other references supplied excerpts or an empty preview.
  Direct ZIP attachment allowed 22 checksums to be verified. A single text
  commit did not establish binary or PR support. Check each required operation.
  These observations concern one case.
- **L-027 — Publication.** The intended safeguard failed to prevent a
  preview exposing B8. The owner accepted temporary Test exposure. The
  R1 homepage remained and Production was unchanged. Homepage checks alone
  cannot establish direct URL or cache isolation. Follow DL-238.

### 5.5 P03 and P04 investigations — 2 January 2027

- **L-028 — Single-session investigations.** In [P03](https://myspace-a.atlassian.net/browse/DL-239)
  one equipped session coordinated research, authorised setup, prototypes,
  evidence analysis and repository updates. Check capabilities first and
  introduce another environment only when it supplies a missing capability.
- **L-029 — Owner effort.** P03 required about 180 owner minutes, including
  configuration and manual testing. Before asking the owner, try direct
  execution, automation, consolidation or equivalent evidence. In P04 the
  owner handled the temporary credential and ran one Google benchmark.
  Automate failure cases and return one sanitised report. Track active owner
  minutes separately from runtime and elapsed time. P04 minutes were not recorded.
- **L-030 — Catalogue accuracy.** In [P04](testing/r2/M0.md#p04) Google
  found the intended work in 39 of 40 title cases. Only three result sets
  included the requested ISBN. Score work discovery, edition identity,
  field agreement and cover correctness separately. Distinguish errors
  from valid empty results.

------------------------------------------------------------------------

## 6. Learning register

Add new lessons to this register as they are discussed. Use a stable
identifier so a lesson can be referenced in later discussions.

**Source for L-011 through L-015:** Codex Cloud adoption and AI workflow
refinement.

**Source and action for L-016** — [DL-37](https://myspace-a.atlassian.net/browse/DL-37),
Decisions 4 and 6. Digital Library implemented the controls in
[PROJECT_WORKFLOW.md §3.3](PROJECT_WORKFLOW.md#33-one-source-of-truth-for-each-type-of-information).
Consider wider adoption in a future AI Development Playbook review.

  -----------------------------------------------------------------------------------
  ID             Topic           Learning             Classification   Status
  -------------- --------------- -------------------- ---------------- --------------
  L-001          AI              Separate             Reusable         Initial
                 collaboration   conversations by                      
                                 responsibility and                    
                                 purpose.                              

  L-002          Documentation   Maintain             Reusable         Initial
                                 authoritative,                        
                                 version-controlled                    
                                 project                               
                                 documentation.                        

  L-003          Project         Distinguish          Reusable         Initial
                 management      requirements,                         
                                 decisions, open                       
                                 questions, tasks,                     
                                 and bugs.                             

  L-004          Git workflow    Match branching to   Reusable         Initial
                                 team size and risk.
                                 Review before
                                 merging (DL-7).

  L-005          Testing         Plan acceptance and  Reusable         Initial
                                 regression testing                    
                                 as part of feature                    
                                 delivery.                             

  L-006          Architecture    Consider             Reusable         Initial
                                 persistence,                          
                                 backups, PWA                          
                                 behaviour, and                        
                                 environments early.                   

  L-007          Information     Coordinate updates   Reusable         Initial
                 alignment       across                                
                                 conversations, Jira,                  
                                 GitHub, and code.                     

  L-008          Methodology     Separate             Reusable         Initial
                                 project-specific                      
                                 knowledge from                        
                                 reusable lessons.                     

  L-009          
Separate environment strategy from hosting-provider selection. Consider using Cloudflare for both test and production in future projects.
                              
  L-010          Recovery        Plan code rollback   Reusable         Initial
                                 and data recovery
                                 separately but
                                 coordinate both
                                 (DL-7).

  L-011          AI tools        Verify access for    Reusable         Initial
                                 each operation.

  L-012          Codex tasks     Group work by        Reusable         Initial
                                 reviewable outcome.
                                 Revisit task size
                                 with experience.

  L-013          AI handover     Make execution       Reusable         Initial
                                 prompts independent
                                 of chat history.

  L-014          AI guidance     Maintain each        Reusable         Initial
                                 instruction at the
                                 appropriate level.

  L-015          Verification    Distinguish agent    Reusable         Initial
                                 reports from
                                 independent checks.

  L-016          Office files    Keep one approved    Reusable         Implemented
                                 master and revise                     in Digital
                                 it in place (DL-37).                  Library.

  L-017          Delegation      Reserve material     Reusable         Initial
                                 choices for owners.

  L-018          Decisions       Group related        Reusable         Initial
                                 choices for review.

  L-019          Preparation     Simulate selected    Reusable         Initial
                                 scenarios early.

  L-020          Change impact   Check rule meaning   Reusable         Initial
                                 across records.

  L-021          Revision        Check reviewed and   Reusable         Initial
                                 merged revisions.

  L-022          AI roles        Assign roles and     Reusable         Initial
                                 limit handovers to
                                 essential context.

  L-023          Owner effort    Measure active time  Reusable         Initial
                                 and quality.

  L-024          Owner reviews   Group by impact.    Reusable         Adopted

  L-025          UX simulation   Check full flows.   Reusable         Adopted

  L-026          Handover        Verify inputs.      Reusable         Adopted

  L-027          Publication     Check exposure.     Reusable         Adopted

  L-028          Investigations  Check capabilities. Reusable         Recorded

  L-029          Owner effort    Automate tests.     Reusable         Recorded

  L-030          Catalogues      Check editions.     Reusable         Recorded

  -----------------------------------------------------------------------------------

------------------------------------------------------------------------

## 7. Document maintenance

This is a living document. Update it when meaningful new experiences,
lessons, or retrospective conclusions emerge.

For each substantial update: - Add or refine the relevant section. - Add
a row to the learning register. - Record any follow-up action and its
destination (for example, a Jira issue or project decision). - Keep
project-specific implementation details in the appropriate project
documentation rather than duplicating the full specification here.

**Follow-up:** Continue capturing project lessons here. Periodically
review L-011 through L-016 for possible incorporation into the AI
Development Playbook. Recording a reusable lesson here does not
formally adopt it as methodology.

**P01 and P02 follow-up (L-017 through L-027).** Apply the
[learning conversion schema](PROJECT_WORKFLOW.md#64-learning-conversion-schema).
Consider impact-based approvals, explicit handover evidence and pre-publication
checks separately for the AI Development Playbook. Project adoption does
not change that repository.

**P03 and P04 follow-up (L-028 through L-030).** Check tool access and plan
owner effort at package start. Use separate accuracy measures in P14 and
P18. Review transfer to other projects separately. These observations do
not revise the workflow or reopen DL-236 or DL-239.
