# DL-32 — Book Display and Statistics

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D4–D5 optional author, cover and ownership values.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-157"></a>
### RQ-157 — Display book covers or placeholder images in book lists

[Jira DL-194](https://myspace-a.atlassian.net/browse/DL-194)

Show each book's cover thumbnail in lists, using a placeholder when the cover is unavailable.

Reserve a consistent cover slot. With a missing URL or failed download, retain a valid cached image if available for that URL, otherwise use a neutral placeholder. Verify that opening and saving the book remain available.

<a id="rq-158"></a>
### RQ-158 — Display book titles and authors in book lists

[Jira DL-195](https://myspace-a.atlassian.net/browse/DL-195)

Show each title and the author when available. Keep books without an author visible.

Wrap long titles and allow long names to remain readable. Omit absent authors without inventing a name. Check [one-step details](DL-10-application-layout-and-navigation.md#rq-137) from both the card and ⋮. Put secondary metadata such as language and ownership in details.

[B8 approved layout · IT · simulated book details with View shelf and bottom actions](assets/DL-32/b8-details.png)

<a id="rq-159"></a>
### RQ-159 — Display essential book information in the book list

[Jira DL-196](https://myspace-a.atlassian.net/browse/DL-196)

Prioritise the cover thumbnail, title, author and shelf in a compact, readable mobile list. Include series and volume when available. Series membership is optional. Reading status and format remain supported attributes and may be displayed.

**SR-03 and P02.2.** SR-03 set these priorities without approving configurable fields. Always show the shelf. [Sticky headings](DL-12-library-search-filtering-and-sorting.md#rq-150) may carry repeated author and, in [Scenario B groups](DL-12-library-search-filtering-and-sorting.md#rq-156), series. Check a series alone, a volume alone and neither. Display each supplied value independently without empty badges or “Vol. null”.

P02.2 subsequently approved exactly two independent [local switches](DL-33-language-and-localization.md#rq-176) for card indicators, reading status and format. Both start hidden. Check all four combinations. Suppress a duplicate status when the heading already gives it. No general column editor or layout switch is included.

[B8 approved layout · IT · simulated cards with both indicators enabled](assets/DL-32/b8-badges.png)

<a id="rq-160"></a>
### RQ-160 — Display shelf names representative icons and associated book counts

[Jira DL-197](https://myspace-a.atlassian.net/browse/DL-197)

Show each shelf's name, representative icon and number of associated books.

Check zero, one and several books on a shelf card. Use [localised counts](DL-33-language-and-localization.md#rq-172). After a successful move, the source loses one and the destination gains one.

<a id="rq-161"></a>
### RQ-161 — Display the number of items matching the current view

[Jira DL-198](https://myspace-a.atlassian.net/browse/DL-198)

Show the number of items matching the current view, including any active filters.

Reconcile the count with all matching items, including those outside the viewport. Check zero matches too. Distinguish the following empty states from [Statistics](#rq-167).

| State | Recovery to offer |
|---|---|
| No shelves | Create the first shelf |
| Shelves exist, no books | Add the first book |
| Opened shelf empty | Add here or return to Shelves |
| No search match | Clear the search |
| No results for selected filters | Change or clear filters |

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

Open **Statistiche / Statistics** from the menu as a dedicated view outside the default lists. Leave it to hide statistics and restore the previous tab, search, filters, order and position.

Check [total](#rq-163), [read](#rq-164), [owned](#rq-165) and [separate lent-out and borrowed counts](#rq-166). With one owned copy, one lent out and one borrowed, expect three total, two owned, one lent out and one borrowed in an unfiltered library. Future metrics stay deferred.

**Open under [RQ-168](#rq-168) / DL-205.** Whether active filters affect statistics or totals always cover the entire library still needs an owner decision. The screen illustrates placement only.

[B8 approved layout · EN · separate Statistics screen with simulated totals](assets/DL-32/b8-statistics.png)

<a id="rq-168"></a>
### RQ-168 — Ensure displayed statistics reflect changes to library data

[Jira DL-205](https://myspace-a.atlassian.net/browse/DL-205)

Update the displayed statistics to reflect changes to library records.
