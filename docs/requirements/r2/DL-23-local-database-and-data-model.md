# DL-23 — Local Database and Data Model

The [DL-3 storage decision](https://myspace-a.atlassian.net/browse/DL-3) defines the local working copy and its relationship to cloud storage.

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

Give each record a unique identifier that stays the same when its details change. A book's identity is independent of its ISBN.

<a id="rq-005"></a>
### RQ-005 — Maintain valid relationships between library records

[Jira DL-42](https://myspace-a.atlassian.net/browse/DL-42)

Keep references between records valid, including each book's link to its shelf.

<a id="rq-006"></a>
### RQ-006 — Support database schema versioning and safe upgrades

[Jira DL-43](https://myspace-a.atlassian.net/browse/DL-43)

Track the database schema version and preserve existing data when upgrading the schema.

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

Keep Test and Production separate, including local libraries, cloud access, synchronisation files and backups.

<a id="rq-010"></a>
### RQ-010 — Protect private library data from unauthorized access or disclosure

[Jira DL-47](https://myspace-a.atlassian.net/browse/DL-47)

Protect private library information against unauthorised access and disclosure on the device and during transfer or storage in the cloud.

<a id="rq-192"></a>
### RQ-192 — Protect cloud synchronization and backup credentials

[Jira DL-229](https://myspace-a.atlassian.net/browse/DL-229)

Protect sync, backup and recovery credentials and tokens from unauthorised use or disclosure. Request only necessary permissions, keep permanent secrets out of public code and prevent leaks in logs, exports and errors. Handle expired or revoked access safely.
