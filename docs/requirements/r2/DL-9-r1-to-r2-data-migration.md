# DL-9 — R1 to R2 Data Migration

Follow the [DL-4 migration and import rules](../../architecture/Data%20Migration%20strategy.md) and the [DL-5 backup and recovery rules](../../architecture/Back%20up%20strategy.md). R2 allows manual file preparation. Automatic R1 conversion is deferred.

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D4–D6.6 header mapping, legacy values and reconciliation.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-032"></a>
### RQ-032 — Support migration using a complete R1 Excel export

[Jira DL-69](https://myspace-a.atlassian.net/browse/DL-69)

Start with a complete R1 Excel export. Import the prepared file into an empty R2 library using the same validation, preview, approval, atomic import and reporting rules as other XLSX imports.

<a id="rq-033"></a>
### RQ-033 — Provide R1-to-R2 mapping and transformation instructions

[Jira DL-70](https://myspace-a.atlassian.net/browse/DL-70)

Prepare a working copy using D6.6. Document conversions, corrections and excluded unsupported data. Leave optional fields blank where permitted. Fill blank shelves manually with real destinations and report and exclude unresolved rows. Never assign a fallback shelf. Inventory empty R1 shelves separately and add them to the optional sheet or recreate them. Correct ambiguous ownership before import.

<a id="rq-034"></a>
### RQ-034 — Preserve original R1 data and independent recovery copies until migration is verified

[Jira DL-71](https://myspace-a.atlassian.net/browse/DL-71)

Keep the original R1 data, untouched export and independent backup until R2 is complete and the migrated library has been verified.

<a id="rq-035"></a>
### RQ-035 — Support restarting the complete migration from the preserved R1 export

[Jira DL-72](https://myspace-a.atlassian.net/browse/DL-72)

Allow corrected incremental imports. For a full restart, reimport from the preserved export after [protected erasure](DL-26-restore-and-disaster-recovery.md#rq-065). Partial resume is unnecessary.

<a id="rq-036"></a>
### RQ-036 — Support migration verification and reconciliation of the resulting library

[Jira DL-73](https://myspace-a.atlassian.net/browse/DL-73)

Rehearse with synthetic data in Test before Production use. Independently compare source, working file and fresh R2 export under D6.6. Reconcile every row, shelf counts, empty shelves, repeated copies and transformations against the report. Correct discrepancies or obtain explicit acceptance. Reporting exclusions alone does not verify migration.
