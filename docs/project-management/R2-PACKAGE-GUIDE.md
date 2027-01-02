# R2 Package Guide

Choose a package whose next outcome is ready. Read across the row to pick
a chat and see what to show the owner first. Adapt the chat to the question.
The first outcome is a review point. The owner accepts milestones against
the [required evidence](../PROJECT_WORKFLOW.md#16-testing-workflow).

`DL-37-Decision-6-Roadmap.xlsx` is the approved planning reference for
scheduling and dependencies. It also lists the full package scope and
requirement IDs. `DL-37-Decision-6-Roadmap.docx` provides the supporting
rationale. Use [DL-37 in Jira](https://myspace-a.atlassian.net/browse/DL-37)
for controlled links to the Office masters in the private Google Drive
folder **Digital Library Project**.

The [R2 Requirements Index](../requirements/r2/README.md) links to the Feature
specifications. See [DL-37](DL-37-R2-DECISIONS.md) for the approved decisions.

## P01–P23

Follow dependencies rather than numerical order. For example, P02–P04 can
start alongside P01. Draft P22 before the P21 rehearsal and finalise it
after P21 acceptance.

| Package | Start or dependency | Suggested chat | First reviewable outcome |
|---|---|---|---|
| P01 Model | Roadmap approved | Architecture | Book/shelf diagram and three cases: rename, no ISBN, blank legacy shelf |
| P02 Mobile patterns | Sketch can start early; reconcile with P01 before P06 | UI/UX | Phone journey from shelf selection to saved book, with IT/EN labels |
| P03 Provider feasibility | Suitability research can start early; integration proof needs isolated Test configuration | Architecture | Review [M0 provider evidence](../testing/r2/M0.md), privacy, independent retrieval and outstanding eligibility checks |
| P04 Metadata feasibility | Sample comparison can start early; mapping depends on model | DL-27 refinement | Compare editions and missing fields on a varied sample; expand toward 30–50 books |
| P05 Local database | P01 and isolation rules. Apply [P05.4 publication safeguards](../PROJECT_WORKFLOW.md#141-current-digital-library-environment-configuration) and track historical cache exclusions in [DL-238](https://myspace-a.atlassian.net/browse/DL-238) | Build | Save and retrieve a disposable record with its stable identity |
| P06 Books and shelves | P02 and P05. Retain verified application-only output when adding UI assets | Build across Features | Add one book to an existing shelf and find it on the phone |
| P07 Offline and version | P05 and P06 | Build | Cold reopen offline and identify the running version |
| P08 Languages | P02 and P06 | Feature/Build | Complete a common interaction in Italian and English |
| P09 Browsing | P06 and P08 | Feature/Build | Find a known book and reconcile a sample count |
| P10 Excel | P05, P06, P08; agree shared safeguards before replacing records | Build | Preview and cancel a disposable import, then verify an approved import |
| P11 Local restore | P05, P07, P10 | Build | Restore a known native sample into an isolated destination |
| P12 Upgrade safeguards | P05, P07, P10, P11 | Build/QA | Show safe handling of an interrupted change or unavailable protective backup |
| P13 Migration rehearsal | P10, P11, P12 | Build/QA | Reconcile an R1-format export, including shelves and representative records |
| P14 Metadata integration | P04, P06, P07, P10 | Build | Demonstrate a correct edition match and safe handling of an ambiguous result |
| P15 Private backup | P03, P11, P12 | Build/QA | Retrieve a valid native backup independently of the original session |
| P16 Manual sync | P03, P12, P15 | Build/QA | Compare two disposable copies, cancel, then verify one chosen direction |
| P17 Scenario A | P08, P09, P13–P16 and their prerequisites | QA | Review evidence for 144 requirements and recover a known book and shelf on a second device |
| P18 B book details | P17 accepted | Feature/Build | Enrich an existing Scenario A book and reopen it |
| P19 B views and shelf gesture | P17; P18 for full review | Feature/Build | Find the enriched book in its series view; check shelf rename |
| P20 Branding | P17 accepted | Feature/Build | Check installed name and continuity of an existing installation |
| P21 B acceptance | P18–P20; draft P22 instructions available for rehearsal | QA | Review the identified candidate, migration/recovery rehearsal and evidence for 155 |
| P22 Cutover instructions | Draft before P21 rehearsal; finalize after P21 acceptance | Release planning | Walk through draft steps, then correct them against rehearsal evidence |
| P23 Single production release | P21 accepted, P22 final and separate explicit owner authorization | Release/QA | Verify served build, migration reconciliation and essential journeys under DL-7 |

## Acceptance and release

At P17, demonstrate independent recovery on a second device using the same
application version. Accept Scenario A only in Cloudflare Pages Test. Check
that an existing A library still works in B before final acceptance.
Keep R1 in Production throughout development. The single Scenario B production
release requires separate, explicit owner authorisation under
[DL-7](../PROJECT_WORKFLOW.md#17-release-workflow).
