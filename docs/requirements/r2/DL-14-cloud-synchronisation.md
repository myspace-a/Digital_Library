# DL-14 — Cloud Synchronisation

Follow the [DL-3 storage decision](https://myspace-a.atlassian.net/browse/DL-3) and the [DL-5 backup and recovery rules](../../architecture/Back%20up%20strategy.md). Protect a differing copy before destructive replacement. The safeguard for overwriting a divergent cloud copy still needs refinement.

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D6.7–D8 sync snapshots, compatibility and access boundaries.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-038"></a>
### RQ-038 — Support connection to a private cloud synchronization provider

[Jira DL-75](https://myspace-a.atlassian.net/browse/DL-75)

Let users connect to private cloud file storage for synchronisation across devices. Prefer Dropbox Basic for development and Test under [DL-239](../../testing/r2/M0.md). Require secure authorisation and connection management under [RQ-192](DL-23-local-database-and-data-model.md#rq-192). Keep user-initiated sync separate from backup history. Resolve Dropbox eligibility before production adoption. Assess Google Drive manual sync independently if reconsidered.

<a id="rq-039"></a>
### RQ-039 — Maintain a provider-independent synchronization architecture

[Jira DL-76](https://myspace-a.atlassian.net/browse/DL-76)

Keep cloud file operations independent of the provider so the same synchronisation rules apply across storage implementations.

<a id="rq-040"></a>
### RQ-040 — Initiate synchronization manually only

[Jira DL-77](https://myspace-a.atlassian.net/browse/DL-77)

Start synchronisation only at the user's request. Never synchronise in the background.

<a id="rq-041"></a>
### RQ-041 — Compare local and cloud datasets before synchronization

[Jira DL-78](https://myspace-a.atlassian.net/browse/DL-78)

Block sync from unreadable local data. Validate the sync snapshot and directional compatibility under D6.7–D7. Compare actual datasets before writing in either direction. A snapshot ID cannot establish which copy to use.

<a id="rq-042"></a>
### RQ-042 — Present differences and allow user-controlled synchronization direction or cancellation

[Jira DL-79](https://myspace-a.atlassian.net/browse/DL-79)

When copies differ, show a comparison and let the user upload the local copy, replace local data with the cloud copy or cancel. Never choose by timestamp or record count. Never merge.

<a id="rq-043"></a>
### RQ-043 — Apply the approved backup safeguard before destructive local replacement

[Jira DL-80](https://myspace-a.atlassian.net/browse/DL-80)

Apply the [backup safeguard](DL-25-backup-management.md#rq-057) before replacing the local library. Synchronisation must leave historical backups untouched.

<a id="rq-044"></a>
### RQ-044 — Handle synchronization failures without leaving the local library partially replaced

[Jira DL-81](https://myspace-a.atlassian.net/browse/DL-81)

Apply downloaded library data atomically, preserving permanent URLs and installation-local settings. Preserve the previous local library on failure or interruption.

<a id="rq-045"></a>
### RQ-045 — Report synchronization outcomes and errors

[Jira DL-82](https://myspace-a.atlassian.net/browse/DL-82)

Report the outcome of an upload or download and explain any errors to the user.

<a id="rq-194"></a>
### RQ-194 — Protect the cloud dataset during failed synchronization

[Jira DL-231](https://myspace-a.atlassian.net/browse/DL-231)

Report failed or interrupted uploads and keep the previous valid cloud synchronisation copy available and intact.
