# DL-32 — Book Display and Statistics

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D4–D5 optional author, cover and ownership values.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-157"></a>
### RQ-157 — Display book covers or placeholder images in book lists

[Jira DL-194](https://myspace-a.atlassian.net/browse/DL-194)

Show each book's cover thumbnail in lists, using a placeholder when the cover is unavailable.

<a id="rq-158"></a>
### RQ-158 — Display book titles and authors in book lists

[Jira DL-195](https://myspace-a.atlassian.net/browse/DL-195)

Show each title and the author when available. Keep books without an author visible.

<a id="rq-159"></a>
### RQ-159 — Display essential book information in the book list

[Jira DL-196](https://myspace-a.atlassian.net/browse/DL-196)

Prioritise the cover thumbnail, title, author and shelf in a compact, readable mobile list. Include series and volume when available. Series membership is optional. Reading status and format remain supported attributes and may be displayed.

<a id="rq-160"></a>
### RQ-160 — Display shelf names representative icons and associated book counts

[Jira DL-197](https://myspace-a.atlassian.net/browse/DL-197)

Show each shelf's name, representative icon and number of associated books.

<a id="rq-161"></a>
### RQ-161 — Display the number of items matching the current view

[Jira DL-198](https://myspace-a.atlassian.net/browse/DL-198)

Show the number of items matching the current view, including any active filters.

<a id="rq-163"></a>
### RQ-163 — Display the total number of books

[Jira DL-200](https://myspace-a.atlassian.net/browse/DL-200)

Show the total book count in the library statistics.

<a id="rq-164"></a>
### RQ-164 — Display the number of books read

[Jira DL-201](https://myspace-a.atlassian.net/browse/DL-201)

Count books marked as read and show the result.

<a id="rq-165"></a>
### RQ-165 — Display the number of owned books

[Jira DL-202](https://myspace-a.atlassian.net/browse/DL-202)

Count only `owned` and `lent_out` copies as owned. Exclude `borrowed`, `not_owned` and `unknown`.

<a id="rq-166"></a>
### RQ-166 — Display separate counts of books lent out and books borrowed

[Jira DL-203](https://myspace-a.atlassian.net/browse/DL-203)

Show **Libri dati in prestito / Books lent out** for `lent_out` only and **Libri presi in prestito / Books borrowed** for `borrowed` only. Lent-out copies also count towards [owned books](#rq-165). Do not combine the counts or track loans.

<a id="rq-167"></a>
### RQ-167 — Allow users to show or hide library statistics

[Jira DL-204](https://myspace-a.atlassian.net/browse/DL-204)

Let users choose whether library statistics are visible.

<a id="rq-168"></a>
### RQ-168 — Ensure displayed statistics reflect changes to library data

[Jira DL-205](https://myspace-a.atlassian.net/browse/DL-205)

Update the displayed statistics to reflect changes to library records.
