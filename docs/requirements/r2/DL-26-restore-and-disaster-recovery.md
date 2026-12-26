# DL-26 — Restore and Disaster Recovery

Follow the [DL-5 backup and recovery rules](../../architecture/Back%20up%20strategy.md) and the [DL-4 migration and import rules](../../architecture/Data%20Migration%20strategy.md). Recovery must be possible independently of the original installation, with access to the backup and a runnable same-version build. Demonstrate recovery on a second device.

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D6.7–D8 validation, recovery and isolation.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-061"></a>
### RQ-061 — List available backups by date provider and validation status and allow selection

[Jira DL-98](https://myspace-a.atlassian.net/browse/DL-98)

Show backups from the connected provider with their dates, provider and validation status. Let the user select one for restoration.

<a id="rq-062"></a>
### RQ-062 — Validate backup integrity and application-version compatibility before restoration

[Jira DL-99](https://myspace-a.atlassian.net/browse/DL-99)

Validate the entire native backup under D6.7–D7, including purpose, environment, integrity and relationships. Require a supported backup format and exact application version, including patch. Reject any mandatory failure without repair or partial writes.

<a id="rq-063"></a>
### RQ-063 — Require protective Excel export before replacing a library and explicit confirmation before restoration

[Jira DL-100](https://myspace-a.atlassian.net/browse/DL-100)

Before replacing a library, verify that a protective Excel export succeeded. Stop if it fails. Only native recovery into a separate destination verified to be empty may skip that export. Always validate the backup and exact version and obtain explicit confirmation before restoring.

<a id="rq-064"></a>
### RQ-064 — Restore the complete dataset without merging preserve historical backups and report result

[Jira DL-101](https://myspace-a.atlassian.net/browse/DL-101)

Replace the whole dataset atomically and report the result. Preserve local settings and keep sync off until the user verifies recovery and explicitly enables it. Never merge, create a cloud backup, change historical backups or automatically upload the protective export.

<a id="rq-065"></a>
### RQ-065 — Provide safe explicitly confirmed full-dataset erasure while preserving independent recovery copies

[Jira DL-102](https://myspace-a.atlassian.net/browse/DL-102)

Explain the consequences of erasing the entire library, require explicit confirmation and apply the [risky operation safeguard](DL-25-backup-management.md#rq-057). Preserve independent recovery copies so migration can restart.

<a id="rq-066"></a>
### RQ-066 — Support recovery following loss or corruption of local browser data

[Jira DL-103](https://myspace-a.atlassian.net/browse/DL-103)

Support recovery through a compatible native backup, cloud copy or independent Excel import as applicable. Report an unreadable library, preserve it and block synchronisation from it. Never treat it as empty. Offer confirmed recovery from a validated same-version backup into a separate verified-empty destination, including another browser or device. Keep sync off until the user verifies the recovered data and explicitly enables it.

<a id="rq-193"></a>
### RQ-193 — Preserve the existing library if restoration fails

[Jira DL-230](https://myspace-a.atlassian.net/browse/DL-230)

Report failed or interrupted restores. Leave the existing library and source backup untouched and leave no partial library in the destination.
