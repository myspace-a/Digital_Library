# DL-23 — Local Database and Data Model

The [DL-3 storage decision](https://myspace-a.atlassian.net/browse/DL-3) defines the local working copy and its relationship to cloud storage.

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D1–D3 identity and relationships, D7 upgrades and D8 isolation.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-001"></a>
### RQ-001 — Use IndexedDB as the local working database

[Jira DL-38](https://myspace-a.atlassian.net/browse/DL-38)

Use IndexedDB for the working copy of the library on the device.

<a id="rq-002"></a>
### RQ-002 — Persist library data across application sessions

[Jira DL-39](https://myspace-a.atlassian.net/browse/DL-39)

Keep saved books, shelves and edits available when the user closes and reopens the app.

<a id="rq-003"></a>
### RQ-003 — Support offline access to stored library data

[Jira DL-40](https://myspace-a.atlassian.net/browse/DL-40)

Let users access the local library without a network connection.

<a id="rq-004"></a>
### RQ-004 — Maintain unique and stable record identifiers

[Jira DL-41](https://myspace-a.atlassian.net/browse/DL-41)

Generate UUID v4 identifiers locally for new books and shelves, including new R1 imports. Preserve valid imported R2 IDs and retain identity through edits, moves, restore and sync. Never intentionally reuse deleted IDs. ISBN is optional and non-unique.

<a id="rq-005"></a>
### RQ-005 — Maintain valid relationships between library records

[Jira DL-42](https://myspace-a.atlassian.net/browse/DL-42)

Validate each saved book’s reference to exactly one existing shelf UUID in the same atomic write as the changes.

<a id="rq-006"></a>
### RQ-006 — Support database schema versioning and safe upgrades

[Jira DL-43](https://myspace-a.atlassian.net/browse/DL-43)

Track an independent increasing integer schema version. Validate existing data, apply supported upgrades sequentially and atomically, and verify data and IDs. Abort on failure without erasing data. Refuse writes to newer schemas.

<a id="rq-007"></a>
### RQ-007 — Prevent partial database changes during atomic operations

[Jira DL-44](https://myspace-a.atlassian.net/browse/DL-44)

Commit all changes in an atomic operation together. If it fails or is interrupted, leave the previous data intact.

<a id="rq-008"></a>
### RQ-008 — Detect and safely handle database initialization and storage failures

[Jira DL-45](https://myspace-a.atlassian.net/browse/DL-45)

Distinguish an empty database from unreadable data or exhausted storage. Report the problem and preserve existing data.

<a id="rq-009"></a>
### RQ-009 — Maintain isolation between test and production data

[Jira DL-46](https://myspace-a.atlassian.net/browse/DL-46)

Identify the runtime explicitly and isolate Development, preview, Test and Production under D8. Preserve R1 storage. Separate Test and Production origins, cloud access, sync files and backups. Disable cloud operations in unknown runtimes.

<a id="rq-010"></a>
### RQ-010 — Protect private library data from unauthorized access or disclosure

[Jira DL-47](https://myspace-a.atlassian.net/browse/DL-47)

Protect library data on devices, in transit and in private storage. Use HTTPS, restrict device access, keep exported files private and exclude record data from technical logs. Exported bytes are readable without application-layer encryption.

<a id="rq-192"></a>
### RQ-192 — Protect cloud synchronization and backup credentials

[Jira DL-229](https://myspace-a.atlassian.net/browse/DL-229)

Protect sync, backup and recovery credentials from unauthorised use or disclosure. Request minimum permissions. Keep permanent secrets out of builds and Git, and credentials out of exports, logs and errors. Prefer short-lived access tokens in memory. Never store refresh tokens in ordinary browser storage or collect provider passwords. Stop affected operations on expiry or revocation and request reauthorisation while preserving offline work and backup safeguards.
