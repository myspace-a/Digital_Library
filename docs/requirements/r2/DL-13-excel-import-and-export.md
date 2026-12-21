# DL-13 — Excel Import and Export

The [DL-4 migration and import rules](../../architecture/Data%20Migration%20strategy.md) apply to initial and subsequent imports. Apply the [DL-5 backup and recovery rules](../../architecture/Back%20up%20strategy.md) before complete imports or other substantial replacements.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-018"></a>
### RQ-018 — Export the complete library in XLSX format

[Jira DL-55](https://myspace-a.atlassian.net/browse/DL-55)

Export the complete supported library as an independent, human-readable XLSX file.

<a id="rq-019"></a>
### RQ-019 — Import library data from XLSX files

[Jira DL-56](https://myspace-a.atlassian.net/browse/DL-56)

Allow repeated XLSX imports into an empty library or one that already contains records.

<a id="rq-020"></a>
### RQ-020 — Support approved Excel field structure and Italian/English header conventions

[Jira DL-57](https://myspace-a.atlassian.net/browse/DL-57)

Support the agreed Excel field structure and both Italian and English column headers.

<a id="rq-021"></a>
### RQ-021 — Validate import files and identify missing, unrecognized or invalid information

[Jira DL-58](https://myspace-a.atlassian.net/browse/DL-58)

Before writing data, identify missing or unrecognised columns, invalid or incomplete values and mandatory fields that cannot be populated. Distinguish warnings and exclusions from valid data.

<a id="rq-022"></a>
### RQ-022 — Preview proposed import changes before modifying the library

[Jira DL-59](https://myspace-a.atlassian.net/browse/DL-59)

Show the proposed changes, record counts and shelves to be created before asking for approval.

<a id="rq-023"></a>
### RQ-023 — Require explicit user approval before importing

[Jira DL-60](https://myspace-a.atlassian.net/browse/DL-60)

Wait for the user's explicit approval of the previewed import before changing the library.

<a id="rq-024"></a>
### RQ-024 — Create required new shelves during an approved import

[Jira DL-61](https://myspace-a.atlassian.net/browse/DL-61)

Create any required new shelves as part of the approved import.

<a id="rq-025"></a>
### RQ-025 — Identify new, identical and conflicting book records during incremental imports

[Jira DL-62](https://myspace-a.atlassian.net/browse/DL-62)

For an incremental import, distinguish new books, identical matches and matches that differ from the existing record.

<a id="rq-026"></a>
### RQ-026 — Allow retention or complete replacement of conflicting records during import

[Jira DL-63](https://myspace-a.atlassian.net/browse/DL-63)

Let users resolve conflicts individually or in bulk. Keep the entire existing record or replace it with the entire incoming record. Never silently overwrite or selectively combine fields.

<a id="rq-027"></a>
### RQ-027 — Perform imports atomically and preserve existing data on failure or interruption

[Jira DL-64](https://myspace-a.atlassian.net/browse/DL-64)

Commit the whole import together. On error or interruption, preserve the previous library, report the failure and allow correction and retry.

<a id="rq-028"></a>
### RQ-028 — Report import results through a mobile-friendly summary and exportable detailed log

[Jira DL-65](https://myspace-a.atlassian.net/browse/DL-65)

Show the outcome, source and imported counts, exclusions, records needing attention, warnings and errors in a mobile summary. Offer an exportable log identifying affected records and explaining individual errors.

<a id="rq-029"></a>
### RQ-029 — Support imported cover URLs and retrieval of missing covers

[Jira DL-66](https://myspace-a.atlassian.net/browse/DL-66)

Preserve supplied cover URLs and use shared book lookup for missing covers. An unavailable cover must not block an otherwise valid import.

<a id="rq-030"></a>
### RQ-030 — Add new books without modifying existing records absent from the import file

[Jira DL-67](https://myspace-a.atlassian.net/browse/DL-67)

Add new books and leave records absent from the file unchanged.

<a id="rq-031"></a>
### RQ-031 — Skip identical existing records without creating duplicates

[Jira DL-68](https://myspace-a.atlassian.net/browse/DL-68)

Skip identical matches so importing the same records again creates no duplicates.
