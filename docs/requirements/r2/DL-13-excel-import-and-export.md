# DL-13 — Excel Import and Export

The [DL-4 migration and import rules](../../architecture/Data%20Migration%20strategy.md) apply to initial and subsequent imports. Apply the [DL-5 backup and recovery rules](../../architecture/Back%20up%20strategy.md) before complete imports or other substantial replacements.

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D4–D6 workbook layout, validation and conflict rules, D7 compatibility and D8 isolation.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-018"></a>
### RQ-018 — Export the complete library in XLSX format

[Jira DL-55](https://myspace-a.atlassian.net/browse/DL-55)

Export the complete supported library as a human-readable XLSX with Books / Libri, Shelves / Scaffali (including empty shelves) and Metadata. Follow D4–D6 for text columns, order and the eight metadata properties.

<a id="rq-019"></a>
### RQ-019 — Import library data from XLSX files

[Jira DL-56](https://myspace-a.atlassian.net/browse/DL-56)

Allow repeated XLSX imports into empty or populated libraries. Require only the Books sheet with Title and Shelf headers. Apply D7 format checks and D8 origin safeguards even when optional sheets are absent.

<a id="rq-020"></a>
### RQ-020 — Support approved Excel field structure and Italian/English header conventions

[Jira DL-57](https://myspace-a.atlassian.net/browse/DL-57)

Map by supported Italian or English headers in any order. Accept mixed-language values, internal codes and only the field-specific D6.6 aliases. Export current labels in the UI language. Apply Genre rules in Scenario B only and reject unsupported input that risks data loss.

<a id="rq-021"></a>
### RQ-021 — Validate import files and identify missing, unrecognized or invalid information

[Jira DL-58](https://myspace-a.atlassian.net/browse/DL-58)

Require title and shelf text on every book row, even with IDs. Report and exclude incomplete mandatory data. Distinguish omitted columns from empty cells and warn of lost information before replacement. Blank optional text becomes `null`, blank Genre becomes an empty collection (`[]`) and missing controlled fields become `unknown`. Exclude rows with malformed IDs or invalid controlled values, including unsupported genres, and report the row, field, original input and reason. Interactive mapping is deferred under RQ-196.

<a id="rq-022"></a>
### RQ-022 — Preview proposed import changes before modifying the library

[Jira DL-59](https://myspace-a.atlassian.net/browse/DL-59)

Preview counts, actions, proposed shelves, conflicts, exclusions, warnings and potential information loss. Identify unknown columns and state that their contents will be omitted. Before any conflict decision, offer a separate XLSX comparison with source row, book ID, title, field, existing value and incoming value, available even if the user then cancels.

<a id="rq-023"></a>
### RQ-023 — Require explicit user approval before importing

[Jira DL-60](https://myspace-a.atlassian.net/browse/DL-60)

Before changing the library, obtain explicit approval of the previewed import and require the user to acknowledge any omission of unknown columns. Final approval can serve as that acknowledgement if it explicitly identifies the omission. No separate dialog or custom mapping interface is required.

<a id="rq-024"></a>
### RQ-024 — Create required new shelves during an approved import

[Jira DL-61](https://myspace-a.atlassian.net/browse/DL-61)

Resolve both sheets together under D6.1–D6.4. Propose new shelves from either sheet and create them on approval. Require explicit resolution or exclusion of inconsistent references. Never infer renames, merges or deletions.

<a id="rq-025"></a>
### RQ-025 — Identify new, identical and conflicting book records during incremental imports

[Jira DL-62](https://myspace-a.atlassian.net/browse/DL-62)

Check incoming duplicates independently of row order under D6.5. Match by valid Book UUID first. Skip identical records. Preserve distinct UUIDs sharing an ISBN and warn. An invalid ISBN alone never establishes identity and triggers a non-blocking warning.

If either or both records lack a usable ISBN, review descriptive matches and require a valid matching UUID for replacement. Without a Book UUID, propose replacement only for a unique valid ISBN match (including equivalent ISBN-10/13 forms) with matching title. Preserve the local UUID. Report ambiguous matches and exclude them from replacement. For an approved new row without an ID or candidate, generate a fresh UUID.

<a id="rq-026"></a>
### RQ-026 — Allow retention or complete replacement of conflicting records during import

[Jira DL-63](https://myspace-a.atlassian.net/browse/DL-63)

Make a separate bulk choice for UUID-confirmed conflicts and for eligible potential matches. Replace all complete records in the group while preserving local IDs, keep/skip all, or stop the entire import. Ambiguous groups allow only report, skip or stop. Never overwrite silently or combine fields. Individual in-app book decisions are [deferred under RQ-197](../../architecture/R2-BOOK-AND-SHELF-MODEL.md#deferred-and-future-enhancements).

<a id="rq-027"></a>
### RQ-027 — Perform imports atomically and preserve existing data on failure or interruption

[Jira DL-64](https://myspace-a.atlassian.net/browse/DL-64)

Commit accepted books and associated shelves together after final approval. Preserve the previous library on cancellation, failure or interruption. Report failures and allow correction and retry.

<a id="rq-028"></a>
### RQ-028 — Report import results through a mobile-friendly summary and exportable detailed log

[Jira DL-65](https://myspace-a.atlassian.net/browse/DL-65)

Show the outcome, actions, source and imported counts, exclusions, records needing attention, warnings and errors in a mobile summary. Offer an exportable detailed log identifying affected records, with source row, field, original value and reason where applicable. Keep this final report separate from the [pre-decision comparison](#rq-022).

<a id="rq-029"></a>
### RQ-029 — Support imported cover URLs and retrieval of missing covers

[Jira DL-66](https://myspace-a.atlassian.net/browse/DL-66)

Compare before enrichment. Preserve supplied URLs. Only for new books missing a URL, try shared lookup when online and permitted and report successful enrichment. Replacements use the incoming URL including intentional clearing, subject to omitted-column warnings. Never enrich retained or skipped records. Lookup failure cannot block import. See the [cover reimport example](../../architecture/R2-BOOK-AND-SHELF-MODEL.md#cover-reimport).

The [P04 assessment](DL-27-online-book-search-and-capture.md#p04) found no qualified route for automatic batch cover enrichment. P14 must establish permission and verify edition accuracy before enabling it. An interactive search result alone does not authorise import enrichment.

<a id="rq-030"></a>
### RQ-030 — Add new books without modifying existing records absent from the import file

[Jira DL-67](https://myspace-a.atlassian.net/browse/DL-67)

Add new books and leave records absent from the file unchanged.

<a id="rq-031"></a>
### RQ-031 — Skip identical existing records without creating duplicates

[Jira DL-68](https://myspace-a.atlassian.net/browse/DL-68)

Skip identical records using D6.5 business-field comparison. Ignore translated labels, genre order, ISBN separators and technical metadata. Case corrections and changes between equivalent stored ISBN-10 and ISBN-13 forms count as edits.
