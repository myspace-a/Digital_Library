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

Select one or more shelves. Match [title](#rq-143) or [author](#rq-144) search within the union of selected shelves (OR). **Tutti / All** or removing the final selection clears only the shelf restriction. Filtering neither selects books for bulk actions nor changes [each copy’s single assignment or creation defaults](DL-11-core-book-management.md#rq-076).

Show horizontally scrollable, expandable quick chips by default. Hide them mid-search with Studio and Viaggi selected. Keep the query, both selections and result count intact. Provide a compact accessible filter control showing the selection count. Reopen it and remove Studio to see only matching Viaggi books.

[B8 approved layout · EN · simulated two-shelf filter with Scenario B hierarchy](assets/DL-12/b8-filters.png)

<a id="rq-149"></a>
### RQ-149 — Provide independent sorting and filtering controls for Books and Shelves views

[Jira DL-186](https://myspace-a.atlassian.net/browse/DL-186)

Keep sorting and filtering controls independent for the Books and Shelves views.

Change shelf order and return to Books. Its query, filter, order and position must survive. Keep Scenario A choices of [title](#rq-145), [author](#rq-146) and [reading status](#rq-147).

<a id="rq-150"></a>
### RQ-150 — Support alphabetical grouping of books by author surname

[Jira DL-187](https://myspace-a.atlassian.net/browse/DL-187)

Group books alphabetically by the author's surname.

In author-only order keep the current author heading visible while scrolling. Check that the sticky heading changes at the next author and leaves each book reachable.

<a id="rq-151"></a>
### RQ-151 — Provide fast alphabetical navigation through the book list

[Jira DL-188](https://myspace-a.atlassian.net/browse/DL-188)

Let users jump directly to an alphabetical position in the book list.

Offer an A–Z picker with named, keyboard-operable touch targets for available alphabetical positions. Offer a right-side index for suitable alphabetical orders, initially off. Jump to a letter, open and close details at that position, then use **In alto / Top**. Keep the filter and order throughout.

<a id="rq-152"></a>
### RQ-152 — Clearly indicate active search filtering and sorting criteria

[Jira DL-189](https://myspace-a.atlassian.net/browse/DL-189)

Show the current search, filters and sort order.

Even with chips hidden, make the criteria discoverable and show the [current result count](DL-32-book-display-and-statistics.md#rq-161). Compare the count before and after narrowing a search.

<a id="rq-153"></a>
### RQ-153 — Allow users to clear active search and filter criteria easily

[Jira DL-190](https://myspace-a.atlassian.net/browse/DL-190)

Let users easily clear search terms and remove active filters.

Clear a query while retaining the selected shelves, then clear the filter to recover the full list. Check [responsiveness](#rq-154) on a large catalogue without prescribing a latency threshold.

<a id="rq-154"></a>
### RQ-154 — Provide responsive search filtering and sorting as the library grows

[Jira DL-191](https://myspace-a.atlassian.net/browse/DL-191)

Keep search, filtering and sorting responsive as the number of books increases.

<a id="rq-155"></a>
### RQ-155 — Allow users to sort books hierarchically by author series and book title

[Jira DL-192](https://myspace-a.atlassian.net/browse/DL-192)

**Scenario B.** Choose up to three distinct keys from author, series, volume, reading status and title. Title ends selection. If omitted, apply title implicitly after every selected key, even after three. Show the effective order without a fourth selector.

| Selection | Expected comparison order |
|---|---|
| Author, Series, Title | Author → Series → Title |
| Author, Series, Volume | Author → Series → Volume → implicit Title |
| Author, Reading status, Series | Author → Reading status → Series → implicit Title |

Check that a repeated key or a key after title cannot be added. With equal author and series, order ordinary numeric volumes naturally (2 before 10) and break equal volumes by title. Preserve source text. Mixed forms (`01`, `1.5`, `IV`, `12A`), missing values, multiple authors and ties beyond title remain open.

[B8 approved layout · EN · simulated Scenario B selection with implicit title](assets/DL-12/b8-order.png)

<a id="rq-156"></a>
### RQ-156 — Allow users to group books hierarchically by author and then by series

[Jira DL-193](https://myspace-a.atlassian.net/browse/DL-193)

Within each author, group trimmed series names case-insensitively while preserving original text. Keep books without author or series accessible. Preserve existing grouping choices.

**Scenario B.** Offer optional author then series grouping when compatible with the selected order. Keep both headings sticky. Scroll between two series by one author, then into another author. Only the relevant headings should change. Do not force nesting on every order. Other combinations and persistence of expanded or collapsed groups remain open.

[B8 approved layout · EN · simulated Scenario B author and series headings with side index](assets/DL-12/b8-grouping.png)
