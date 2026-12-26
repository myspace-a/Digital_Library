# DL-12 — Library Search, Filtering and Sorting

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D4–D5 series grouping and volume ordering.

## Requirements

Scenario B adds [RQ-155](#rq-155), [RQ-156](#rq-156). The remaining requirements belong to the Scenario A foundation.

<a id="rq-143"></a>
### RQ-143 — Search the library by book title

[Jira DL-180](https://myspace-a.atlassian.net/browse/DL-180)

Find books in the local library by title.

<a id="rq-144"></a>
### RQ-144 — Search the library by author

[Jira DL-181](https://myspace-a.atlassian.net/browse/DL-181)

Find books in the local library by author.

<a id="rq-145"></a>
### RQ-145 — Sort books by title

[Jira DL-182](https://myspace-a.atlassian.net/browse/DL-182)

Let users order the book list by title.

<a id="rq-146"></a>
### RQ-146 — Sort books by author

[Jira DL-183](https://myspace-a.atlassian.net/browse/DL-183)

Let users order the book list by author.

<a id="rq-147"></a>
### RQ-147 — Sort books by reading status

[Jira DL-184](https://myspace-a.atlassian.net/browse/DL-184)

Let users order the book list by reading status.

<a id="rq-148"></a>
### RQ-148 — Filter books by shelf

[Jira DL-185](https://myspace-a.atlassian.net/browse/DL-185)

Limit the book list to books on the selected shelf.

<a id="rq-149"></a>
### RQ-149 — Provide independent sorting and filtering controls for Books and Shelves views

[Jira DL-186](https://myspace-a.atlassian.net/browse/DL-186)

Keep sorting and filtering controls independent for the Books and Shelves views.

<a id="rq-150"></a>
### RQ-150 — Support alphabetical grouping of books by author surname

[Jira DL-187](https://myspace-a.atlassian.net/browse/DL-187)

Group books alphabetically by the author's surname.

<a id="rq-151"></a>
### RQ-151 — Provide fast alphabetical navigation through the book list

[Jira DL-188](https://myspace-a.atlassian.net/browse/DL-188)

Let users jump directly to an alphabetical position in the book list.

<a id="rq-152"></a>
### RQ-152 — Clearly indicate active search filtering and sorting criteria

[Jira DL-189](https://myspace-a.atlassian.net/browse/DL-189)

Show the current search, filters and sort order.

<a id="rq-153"></a>
### RQ-153 — Allow users to clear active search and filter criteria easily

[Jira DL-190](https://myspace-a.atlassian.net/browse/DL-190)

Let users easily clear search terms and remove active filters.

<a id="rq-154"></a>
### RQ-154 — Provide responsive search filtering and sorting as the library grows

[Jira DL-191](https://myspace-a.atlassian.net/browse/DL-191)

Keep search, filtering and sorting responsive as the number of books increases.

<a id="rq-155"></a>
### RQ-155 — Allow users to sort books hierarchically by author series and book title

[Jira DL-192](https://myspace-a.atlassian.net/browse/DL-192)

Offer an additional sort order by author, then series, then book title. Preserve existing sort choices.

<a id="rq-156"></a>
### RQ-156 — Allow users to group books hierarchically by author and then by series

[Jira DL-193](https://myspace-a.atlassian.net/browse/DL-193)

Within each author, group trimmed series names case-insensitively while preserving original text. Keep books without author or series accessible. Preserve existing grouping choices.
