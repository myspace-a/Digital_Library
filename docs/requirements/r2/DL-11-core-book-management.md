# DL-11 — Core Book Management

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D1–D5 shelf selection, fields and controlled values.

## Requirements

Scenario B adds [RQ-079](#rq-079). The remaining requirements belong to the Scenario A foundation.

<a id="rq-067"></a>
### RQ-067 — Allow manual creation of a book

[Jira DL-104](https://myspace-a.atlassian.net/browse/DL-104)

Let users enter and save a book manually, including offline or when lookup fails.

Use a single column. Keep **Titolo / Title**, **Scaffale / Shelf**, **Autore / Author** and **ISBN** visible. Only [preselect a shelf](#rq-076) when creation starts inside it. From general Books, even with one or several filter chips selected, require a choice. Offer [inline creation](DL-29-shelf-management.md#rq-107). Never offer “No shelf” or default to the last shelf. [Editing](#rq-068) retains a valid assignment unless changed.

Show a translated summary above the optional fields in **Altri dettagli / More details**. Manual defaults are [Italian](#rq-075) (`it`), [Paper](#rq-074) (`paper`), [To read](#rq-072) (`to_read`) and [Owned](#rq-073) (`owned`). Support the full [field dictionary](#rq-070), including independent series and volume and [cover information](#rq-077), even where B8 omits fields. Optional [Genere / Genre](#rq-079), [ISBN editing](DL-28-enhanced-book-editing.md#rq-099) and [cover display while editing](DL-28-enhanced-book-editing.md#rq-104) remain in B. See [confirmed deletion](#rq-069) for removal.

<a id="rq-068"></a>
### RQ-068 — Allow editing of existing book records

[Jira DL-105](https://myspace-a.atlassian.net/browse/DL-105)

Let users change the details of an existing book and save the changes to that record.

<a id="rq-069"></a>
### RQ-069 — Allow deletion of individual books with confirmation

[Jira DL-106](https://myspace-a.atlassian.net/browse/DL-106)

Ask for confirmation before deleting an individual book. Preserve other records.

<a id="rq-070"></a>
### RQ-070 — Support the defined book metadata fields

[Jira DL-107](https://myspace-a.atlassian.net/browse/DL-107)

Use the D4–D5 field dictionary and defaults. Author is optional. Series and volume are independent optional text fields. Preserve leading zeros and repeated combinations. Genre is added in [Scenario B](#rq-079).

<a id="rq-071"></a>
### RQ-071 — Validate mandatory fields and book attribute values

[Jira DL-108](https://myspace-a.atlassian.net/browse/DL-108)

Require a trimmed nonblank title and valid shelf. Validate controlled values under D4–D6. Normalise ISBN as text and warn on format or check-digit errors without blocking save or import. Ordinary duplicate ISBN checks remain deferred under RQ-078. Keep Excel duplicate checks.

**Check** a spaces-only title and missing shelf together. Show both [field errors](DL-10-application-layout-and-navigation.md#rq-141), focus Title first and prevent the write. Correct the title and select one existing shelf. Save offline with neither author nor ISBN, then reopen the copy. A second example with an invalid ISBN must allow saving after the warning.

<a id="rq-072"></a>
### RQ-072 — Support predefined reading statuses

[Jira DL-109](https://myspace-a.atlassian.net/browse/DL-109)

Allow free changes between to read (manual default), reading, read and unspecified.

<a id="rq-073"></a>
### RQ-073 — Support predefined ownership statuses

[Jira DL-110](https://myspace-a.atlassian.net/browse/DL-110)

Distinguish owned (manual default), lent out, borrowed, not owned and unspecified. Lent-out copies remain owned. No loan tracking is required.

<a id="rq-074"></a>
### RQ-074 — Support predefined book formats

[Jira DL-111](https://myspace-a.atlassian.net/browse/DL-111)

Store one format per copy. Offer paper (manual default), ebook, audiobook and unspecified. Reliable online format takes precedence over the default.

<a id="rq-075"></a>
### RQ-075 — Support predefined book languages

[Jira DL-112](https://myspace-a.atlassian.net/browse/DL-112)

Store book language independently of the interface. Default manual entry to Italian. Apply D4–D5 language codes and lookup rules, distinguishing other from unspecified.

<a id="rq-076"></a>
### RQ-076 — Associate each book with exactly one shelf

[Jira DL-113](https://myspace-a.atlassian.net/browse/DL-113)

Reference one existing shelf by UUID. Preselect the current shelf when adding from it, otherwise require explicit selection. Allow changes and preserve the assignment on edit unless changed. Create a first shelf if needed. Use no remembered or default shelf.

<a id="rq-077"></a>
### RQ-077 — Support storing cover image information for each book

[Jira DL-114](https://myspace-a.atlassian.net/browse/DL-114)

Store the optional cover URL separately from the replaceable local thumbnail. Apply D4–D5 cache and placeholder rules. Cache failures must never block book operations.

<a id="rq-079"></a>
### RQ-079 — Support Genre (English) and Genere (Italian)

[Jira DL-116](https://myspace-a.atlassian.net/browse/DL-116)

Store zero or more distinct codes from the D5 bilingual catalogue under **Genre** in English and **Genere** in Italian. Treat missing legacy genres as an empty collection in B. Allow no primary genre. Custom entries are [deferred under RQ-195](../../architecture/R2-BOOK-AND-SHELF-MODEL.md#deferred-and-future-enhancements).

<a id="rq-080"></a>
### RQ-080 — Support a growing library without an artificial application-imposed book count limit

[Jira DL-117](https://myspace-a.atlassian.net/browse/DL-117)

Let the collection grow without imposing a fixed application limit on the number of books.
