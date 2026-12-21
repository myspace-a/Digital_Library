# DL-29 — Shelf Management

## Requirements

Scenario B adds [RQ-113](#rq-113). The remaining requirements belong to the Scenario A foundation.

<a id="rq-107"></a>
### RQ-107 — Create shelves

[Jira DL-144](https://myspace-a.atlassian.net/browse/DL-144)

Let users create shelves to organise their books.

<a id="rq-108"></a>
### RQ-108 — Rename existing shelves

[Jira DL-145](https://myspace-a.atlassian.net/browse/DL-145)

Let users change a shelf's name while retaining its book associations.

<a id="rq-109"></a>
### RQ-109 — Delete shelves safely

[Jira DL-146](https://myspace-a.atlassian.net/browse/DL-146)

Handle deletion of a populated shelf without silently losing books.

<a id="rq-110"></a>
### RQ-110 — Detect duplicate shelf names using case-insensitive comparison

[Jira DL-147](https://myspace-a.atlassian.net/browse/DL-147)

Detect matching shelf names even when their capitalisation differs.

<a id="rq-111"></a>
### RQ-111 — Offer merging when renaming a shelf to an existing shelf name

[Jira DL-148](https://myspace-a.atlassian.net/browse/DL-148)

If the new name matches an existing shelf, let the user confirm a merge or choose a different name.

<a id="rq-112"></a>
### RQ-112 — Preserve valid book-to-shelf relationships during shelf operations

[Jira DL-149](https://myspace-a.atlassian.net/browse/DL-149)

Keep book assignments valid through shelf renaming, merging and deletion.

<a id="rq-113"></a>
### RQ-113 — Prevent unintended shelf navigation while editing a shelf name

[Jira DL-150](https://myspace-a.atlassian.net/browse/DL-150)

While the user edits a shelf name, prevent unintended navigation into the shelf, including on touchscreens.
