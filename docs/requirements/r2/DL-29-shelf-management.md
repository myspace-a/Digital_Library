# DL-29 — Shelf Management

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D1–D3 shelf identity and atomic operations.

## Requirements

Scenario B adds [RQ-113](#rq-113). The remaining requirements belong to the Scenario A foundation.

<a id="rq-107"></a>
### RQ-107 — Create shelves

[Jira DL-144](https://myspace-a.atlassian.net/browse/DL-144)

Let users create shelves to organise their books.

<a id="rq-108"></a>
### RQ-108 — Rename existing shelves

[Jira DL-145](https://myspace-a.atlassian.net/browse/DL-145)

Change the shelf name once. Keep its UUID and every book reference unchanged so all associated books display the new name.

<a id="rq-109"></a>
### RQ-109 — Delete shelves safely

[Jira DL-146](https://myspace-a.atlassian.net/browse/DL-146)

Confirm deletion of an empty shelf, including the last one. For a populated shelf offer a confirmed merge into a different existing shelf or cancel. Create a destination first if necessary.

<a id="rq-110"></a>
### RQ-110 — Detect duplicate shelf names using case-insensitive comparison

[Jira DL-147](https://myspace-a.atlassian.net/browse/DL-147)

Require trimmed, non-empty shelf names unique under case-insensitive comparison.

<a id="rq-111"></a>
### RQ-111 — Offer merging when renaming a shelf to an existing shelf name

[Jira DL-148](https://myspace-a.atlassian.net/browse/DL-148)

If the new name matches an existing shelf, let the user confirm a merge or choose a different name.

<a id="rq-112"></a>
### RQ-112 — Preserve valid book-to-shelf relationships during shelf operations

[Jira DL-149](https://myspace-a.atlassian.net/browse/DL-149)

Keep every assignment valid. Atomically reassign all source books and remove the source shelf on merge. Preserve destination and book IDs. Never delete or merge books. Apply DL-5 safeguards where applicable.

<a id="rq-113"></a>
### RQ-113 — Prevent unintended shelf navigation while editing a shelf name

[Jira DL-150](https://myspace-a.atlassian.net/browse/DL-150)

While the user edits a shelf name, prevent unintended navigation into the shelf, including on touchscreens.
