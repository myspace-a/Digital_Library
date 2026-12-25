# Digital Library --- Learnings & Retrospective

**Document status:** Initial baseline\
**Last updated:** 2026-12-25\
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

**Current status:** Initial baseline created. Further lessons and
retrospective findings are expected as Digital Library development
continues.
