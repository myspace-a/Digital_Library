# DL-25 — Backup Management

Apply the [DL-5 backup and recovery rules](../../architecture/Back%20up%20strategy.md) with one primary provider. Cloudflare R2 backup and multiple active providers, including partial-success handling, are deferred.

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D6.7–D8 native snapshots, compatibility and provider boundaries.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-046"></a>
### RQ-046 — Create complete independently restorable native library backups

[Jira DL-83](https://myspace-a.atlassian.net/browse/DL-83)

Create a complete independent D6.7–D6.8 JSON snapshot of permanent library data. Preserve IDs, shelf links, empty shelves and cover URLs. Exclude installation-local settings and caches. Recovery must be independent of sync, Excel and prior backups.

<a id="rq-047"></a>
### RQ-047 — Identify application version and backup-format version in each backup

[Jira DL-84](https://myspace-a.atlassian.net/browse/DL-84)

Record the exact producing application version and independent backup format version alongside the other common metadata, backupId and backupReason. Follow D7 for compatibility.

<a id="rq-048"></a>
### RQ-048 — Allow users to create manual backups

[Jira DL-85](https://myspace-a.atlassian.net/browse/DL-85)

Let users create a manual backup at any time through Backup Management. Count it towards retention.

<a id="rq-049"></a>
### RQ-049 — Automatically create protective backups before agreed risky operations

[Jira DL-86](https://myspace-a.atlassian.net/browse/DL-86)

Back up immediately before synchronisation replaces the entire local library. Apply the same safeguard to complete imports or migrations, bulk deletion and other substantial replacements or removals. Exclude routine individual edits and scheduled backups. Restoration uses the separate [protective export](DL-26-restore-and-disaster-recovery.md#rq-063).

Under [DL-86 Decision 3.6](https://myspace-a.atlassian.net/browse/DL-86), assess potentially risky schema and application upgrades against existing DL-5 safeguards in coordination with [RQ-006](DL-23-local-database-and-data-model.md#rq-006), [RQ-016](DL-24-offline-operation-and-pwa.md#rq-016) and [RQ-017](DL-24-offline-operation-and-pwa.md#rq-017). Apply protective backups where those safeguards require them. This adds no backup trigger or blanket requirement for upgrades. Trigger thresholds and upgrade sequencing remain pending refinement.

<a id="rq-050"></a>
### RQ-050 — Support user-owned private provider-independent backup storage

[Jira DL-87](https://myspace-a.atlassian.net/browse/DL-87)

Store backups privately under the user's control, independently of deployment resources. Rely on provider security without requiring additional application encryption.

<a id="rq-051"></a>
### RQ-051 — Prefer Dropbox Basic for private backup development and testing, subject to production eligibility

[Jira DL-88](https://myspace-a.atlassian.net/browse/DL-88)

Use Dropbox Basic as the preferred candidate for the single primary backup provider in development and Test. Demonstrate private storage, appropriate permissions and consent, and independent retrieval. Resolve Dropbox policy eligibility before production adoption.

Google Drive remains a conditional alternative. Keep Drive API backup blocked unless Google grants express prior written consent. See the [P03 evidence and remaining checks](../../testing/r2/M0.md).

<a id="rq-054"></a>
### RQ-054 — Retain the five most recent valid backups per provider

[Jira DL-91](https://myspace-a.atlassian.net/browse/DL-91)

Keep the five most recent valid backups for the provider, counting both manual and automatic backups. Failed attempts never count.

<a id="rq-055"></a>
### RQ-055 — Validate backup creation integrity and restoration readiness before removing older backups

[Jira DL-92](https://myspace-a.atlassian.net/browse/DL-92)

Check successful creation, readability and integrity, then verify that the contents and structure support restoration by the compatible version. Only a new valid backup permits retention to remove an older one.

<a id="rq-056"></a>
### RQ-056 — Report provider outcomes support retries and suspend automatic backups to failing providers

[Jira DL-93](https://myspace-a.atlassian.net/browse/DL-93)

Report the provider result and allow retries. Suspend automatic backups on availability, upload or quota failures and inform the user. Resume only after a successful manual backup to that provider. Never delete valid backups to free space automatically.

<a id="rq-057"></a>
### RQ-057 — Enforce the approved backup-failure safeguard before risky operations

[Jira DL-94](https://myspace-a.atlassian.net/browse/DL-94)

Proceed normally only after the eligible primary provider creates and validates the protective backup. If it is absent, suspended or unavailable, or creation or validation fails, stop. Require a manual Excel export, verify success and then obtain explicit user approval before proceeding.

<a id="rq-058"></a>
### RQ-058 — Provide a dedicated Backup Management interface with provider and backup status

[Jira DL-95](https://myspace-a.atlassian.net/browse/DL-95)

Show the provider connection, latest backup date and result, retained backups, validation status and whether automatic backups are active or suspended. Show failures, required actions and controls for backup and recovery.

<a id="rq-059"></a>
### RQ-059 — Allow backup downloads confirmed deletion and provider connection management

[Jira DL-96](https://myspace-a.atlassian.net/browse/DL-96)

Allow downloads and require explicit confirmation to delete one or all backups. Disconnecting stops future backups and preserves files. Allow reconnection to the same account with access to its history where supported.

<a id="rq-060"></a>
### RQ-060 — Allow application use without a configured backup provider and show protection status

[Jira DL-97](https://myspace-a.atlassian.net/browse/DL-97)

Make cloud backup optional at setup. Show whether the library is protected and keep manual Excel export available without a provider.
