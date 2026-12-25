# DL-37 — Define Requirements Baseline and Scope

The owner approved all six planning decisions through 22 December 2026.
[DL-37 in Jira](https://myspace-a.atlassian.net/browse/DL-37) holds the approval
history and amendments. Its opening **Approved decisions** groups the first
two outcomes without separate titles. The headings below describe them.
Later approvals supersede earlier lists of outstanding decisions.

DL-37 is closed. The roadmap documentation has been published and verified.
Use the controlled links in DL-37 to access the Office masters in the private
Google Drive folder **Digital Library Project**.

## Decision 1 — Epics, Features and Requirements

The owner retained the DL-6 relationships and distinguished three levels of
work. An Epic groups an area across sessions. A Feature groups a coherent,
independently testable increment, ideally small enough for a focused session.
A Requirement specifies testable behaviour. This lets the owner review a
capability without approving every possible enhancement. Apply the
[Jira issue rules](../JIRA_ISSUE_USAGE.md) for links, status and maturity.

## Decision 2 — Approved hierarchy

The owner grouped 21 Features under five Epics to give each capability a home
and make shared design decisions visible before individual screens are built.
The [R2 Requirements Index](../requirements/r2/README.md) applies this structure.

| Epic | Features |
| --- | --- |
| DL-8 Foundation and Architecture | DL-23, DL-24 |
| DL-19 Data Management and Protection | DL-13, DL-9, DL-14, DL-25, DL-26 |
| DL-20 Library Management | DL-11, DL-27, DL-28, DL-29, DL-30, DL-31 |
| DL-21 User Experience | DL-10, DL-12, DL-32, DL-33, DL-34 |
| DL-22 Release and Distribution | DL-15, DL-35, DL-36 |

Agree the overall mobile design before individual screens. Automatic merging,
Android distribution and Play publication were deferred. The
[DL-5 safeguards](../architecture/Back%20up%20strategy.md) supersede the
historical blanket Excel export before sync.

## Decision 3 — Requirements baseline

To separate identification from release selection, the owner approved the
five Epic reviews and the completeness and dependency review (3.1–3.6).
They covered the [R1 reference](../reference/r1/R1_REQUIREMENTS.md), all 24
backlog items and DL-1 through DL-7. The audit retained 191 IDs, extended
RQ-008 for storage failures and added credential protection
[RQ-192](../requirements/r2/DL-23-local-database-and-data-model.md#rq-192),
atomic restoration [RQ-193](../requirements/r2/DL-26-restore-and-disaster-recovery.md#rq-193)
and failed-upload protection [RQ-194](../requirements/r2/DL-14-cloud-synchronisation.md#rq-194).

Jira records 194 product requirements (RQ-001–RQ-194), each linked to one
owning Feature. Exclude test RQ-000. The audit checked coverage and ownership.
Inherited R1 behaviour still needs R2 verification.

## Decision 4 — R2 scope and release strategy

On 20 December the owner selected revised Scenario B to validate the foundation
early while avoiding an intermediate production migration. Keep R1 in
Production throughout development. Accept Scenario A (144) only in Cloudflare
Pages Test. Add 11 for B (155 unique requirements). Make one Scenario B
production release only after final acceptance and separate explicit owner
authorisation under the [DL-7 release workflow](../PROJECT_WORKFLOW.md#17-release-workflow).

The approved scope matrix `DL-37-Decision-4-Scope-Matrix.xlsx` and the
recorded decisions govern R2 scope. Jira allocation was reconciled against
the matrix. `DL-37-Decision-4-Scope-Review-Historical.docx` contains
historical analysis only.

The 39 deferred IDs have no committed version. Scenario C remains a set of
individual future candidates. R2 retains one primary backup provider subject
to feasibility. Cloudflare R2 storage and multiple providers are deferred.
Genre/Genere and shelf rename protection enter in B. Keep ISBN editing
independent of deferred creation checks. Apply the
[display priorities](../requirements/r2/DL-32-book-display-and-statistics.md#rq-159)
and preserve [migration safeguards](../architecture/Data%20Migration%20strategy.md).

## Decision 5 — Requirements Documentation

The owner approved one index and one specification per in-scope Feature so
detailed behaviour and acceptance criteria have a single maintained home.
Jira owns IDs, allocation, relationships, status and maturity. Stable lowercase
anchors and reciprocal Jira links connect the two systems. Follow the
[coordinated refinement process](../JIRA_ISSUE_USAGE.md#9-sources-of-truth-and-update-process)
for owner-approved changes.

[PR #3](https://github.com/myspace-a/Digital_Library/pull/3) published the
index and 17 specifications on release-2. The 21 December reconciliation
verified all 155 sections and their links, excluding the 39 deferred IDs and
RQ-000. Detailed refinement and product testing continue separately.

## Decision 6 — R2 development roadmap

Open the [R2 Package Guide](R2-PACKAGE-GUIDE.md) to choose the next ready
package, its working chat and the first outcome to review.

On 22 December the owner approved 23 packages and seven milestones.
`DL-37-Decision-6-Roadmap.xlsx` is the approved planning reference for
scheduling and dependencies. `DL-37-Decision-6-Roadmap.docx` provides
the supporting rationale.

Early phone feedback and feasibility work expose risks while independent local
work continues. Apply the [development workflow](../PROJECT_WORKFLOW.md#12-development-workflow)
and [milestone evidence rules](../PROJECT_WORKFLOW.md#16-testing-workflow).

Settle identity before storage and safeguards before replacement. Test offline
restart separately from the first phone journey. Prove local restore and
protection before migration rehearsal. Require private backup, manual sync
and independent same-version second-device recovery for A. Check continuity
of an existing A library in B. Draft cutover and recovery instructions before
rehearsal and finalise them after acceptance of the identified B candidate.

**Outstanding work.** The first planned Task (P01) is to document and
review the R2 book-and-shelf model.
The owner confirmed the Work package field exists. Verify it accepts P01
when Task creation is authorised. Revisit the 99 active-owner-hour estimate
after M1. Provider eligibility, private retrieval, runnable matching builds,
catalogue quality, credentials, series overwrite and divergent cloud-copy
handling still need investigation or agreement. Planning approval grants
no authority to implement or release.
