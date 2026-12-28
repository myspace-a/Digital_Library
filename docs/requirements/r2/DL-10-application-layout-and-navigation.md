# DL-10 — Application Layout and Navigation

<a id="p02"></a>
## Shared mobile patterns and storyboard

[DL-237](https://myspace-a.atlassian.net/browse/DL-237) · P02 · M0 · 28 December 2026

The owner approved the B4 catalogue navigation, B6 cards and direct details, B7 entry and recovery rules, and the consolidated B8 design. See the [Approved B8 prototype](../../prototypes/r2/README.md) for local review instructions and the [B8 HTML](../../prototypes/r2/P02-B8.html) for the frozen reference. Return to the [requirements index](README.md).

These are design expectations. B8 uses fictional records, temporary preferences and simulated lookup, scans and failures. Editing and deletion are disabled in the demo. Test controls, reduced fields and sample totals do not establish application behaviour or verification. Each Feature retains its own scenario limits.

### From Studio to a saved book

Start with three books. The totals below count all books on each shelf and in the library, independent of the visible list. Follow either sequence in order. Each link opens a full-size panel with simulated data.

#### Italian

B8 **approved layout** · IT · simulated creation in Studio

1. [IT · Scaffali — Studio has 2 books and Viaggi has 1](assets/DL-10/b8-it-01.png)
2. [IT · Aggiungi libro — Open Studio and select Aggiungi libro](assets/DL-10/b8-it-02.png)
3. [IT · Manuale — Studio is selected and can be changed](assets/DL-10/b8-it-03.png)
4. [IT · Salva — La città di carta by Marta Galli, ISBN left blank](assets/DL-10/b8-it-04.png)
5. [IT · Libro salvato — Find the saved copy in Studio (3), Viaggi stays at 1, library total 4](assets/DL-10/b8-it-05.png)

<a href="assets/DL-10/b8-it-05.png"><img src="assets/DL-10/b8-it-05.png" width="220" alt="Italian B8 confirmation with La città di carta highlighted in Studio and four books in the library"></a>

#### English

B8 **approved layout** · EN · simulated creation in Studio

1. [EN · Shelves — Studio has 2 books and Viaggi has 1](assets/DL-10/b8-en-01.png)
2. [EN · Add book — Open Studio and select Add book](assets/DL-10/b8-en-02.png)
3. [EN · Manual — Studio is selected and can be changed](assets/DL-10/b8-en-03.png)
4. [EN · Save — La città di carta by Marta Galli, ISBN left blank](assets/DL-10/b8-en-04.png)
5. [EN · Book saved — Find the saved copy in Studio (3), Viaggi stays at 1, library total 4](assets/DL-10/b8-en-05.png)

<a href="assets/DL-10/b8-en-05.png"><img src="assets/DL-10/b8-en-05.png" width="220" alt="English B8 confirmation with La città di carta highlighted in Studio and four books in the library"></a>

### Exceptions and implementation handover

Repeat in both languages with [missing fields](DL-11-core-book-management.md#rq-071), [first shelf](DL-29-shelf-management.md#rq-107), [cancellation](#rq-138), [offline or delayed lookup](DL-27-online-book-search-and-capture.md#rq-096), [language change](DL-33-language-and-localization.md#rq-171) and [failed or repeated Save](#rq-142).

Follow the [package dependencies](../../project-management/R2-PACKAGE-GUIDE.md).

- **P06** follows P02 and P05. Demonstrate navigation, stable shelf identity, [manual creation](DL-11-core-book-management.md#rq-067), validation, safe cancellation, recovery and committed counts on a phone.
- **P08** follows P02 and P06. Use both sequences to check [translation parity](DL-33-language-and-localization.md#rq-169), local preferences and unchanged library data.
- **P09** takes [foundation browsing](DL-12-library-search-filtering-and-sorting.md#rq-148) and [view counts](DL-32-book-display-and-statistics.md#rq-161). **P14** takes [metadata review and fallback](DL-27-online-book-search-and-capture.md#rq-086).
- **P18/P19** retain Scenario B book details, [hierarchy](DL-12-library-search-filtering-and-sorting.md#rq-155) and shelf rename protection. Final branding stays with P20.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-130"></a>
### RQ-130 — Provide a responsive mobile-first application layout

[Jira DL-167](https://myspace-a.atlassian.net/browse/DL-167)

Design for smartphones first and adapt the layout to larger screens, including desktop browsers.

Use the Catalogo layout with dark text on a cool neutral background, compact white cards, blue actions and stable header tabs. Give the selected tab a visible marker and expose its state to assistive technology. Keep the same destinations on desktop.

**Check** the [supported browsers](DL-24-offline-operation-and-pwa.md#rq-015) at narrow Android widths and on desktop, with enlarged text, long translations and the on-screen keyboard open. Labels and actions remain readable and reachable without horizontal page scrolling.

<a id="rq-131"></a>
### RQ-131 — Provide an application header with access to primary navigation and controls

[Jira DL-168](https://myspace-a.atlassian.net/browse/DL-168)

Provide access to primary navigation and controls in the application header.

Keep the menu, current path, tabs and contextual creation action together. Show **Aggiungi scaffale / Add shelf** in Shelves and **Aggiungi libro / Add book** in Books, including inside a shelf.

<a id="rq-132"></a>
### RQ-132 — Provide an application menu for settings and supporting capabilities

[Jira DL-169](https://myspace-a.atlassian.net/browse/DL-169)

Make settings and supporting capabilities available from the application menu.

Expose settings, display controls, [language](DL-33-language-and-localization.md#rq-171) and [Statistics](DL-32-book-display-and-statistics.md#rq-167). Future management screens and final menu order remain outside P02.

<a id="rq-133"></a>
### RQ-133 — Provide dedicated Books and Shelves views with navigation between them

[Jira DL-170](https://myspace-a.atlassian.net/browse/DL-170)

Let users switch between dedicated Books and Shelves views.

Switch with **Libri / Books** and **Scaffali / Shelves**. Returning restores each list’s [independent controls](DL-12-library-search-filtering-and-sorting.md#rq-149) and position.

<a id="rq-134"></a>
### RQ-134 — Display the current navigation context and breadcrumb path

[Jira DL-171](https://myspace-a.atlassian.net/browse/DL-171)

Show the current location and the breadcrumb path that leads to it.

For example, **Scaffali › Studio / Shelves › Studio** identifies an opened shelf. Return via the parent to the previous shelf list with its search intact.

<a id="rq-135"></a>
### RQ-135 — Allow users to navigate directly from a shelf to its associated books

[Jira DL-172](https://myspace-a.atlassian.net/browse/DL-172)

Opening a shelf shows the books assigned to it in that shelf's context.

Open the [shelf card](DL-32-book-display-and-statistics.md#rq-160) to enter this context. Compare adding here with adding from Books with only Studio [filtered](DL-12-library-search-filtering-and-sorting.md#rq-148). Only the former [preselects Studio](DL-11-core-book-management.md#rq-076).

<a id="rq-136"></a>
### RQ-136 — Provide easy access to manual book creation online search and ISBN scanning

[Jira DL-173](https://myspace-a.atlassian.net/browse/DL-173)

Keep manual entry, online search and ISBN scanning easy to reach when adding a book.

Open the [manual form](DL-11-core-book-management.md#rq-067) immediately. Offer **Cerca online / Look up** by title or ISBN and **Scansiona ISBN / Scan ISBN** alongside it. Follow the [review rules](DL-27-online-book-search-and-capture.md#rq-086).

<a id="rq-137"></a>
### RQ-137 — Provide contextual actions for books and shelves

[Jira DL-174](https://myspace-a.atlassian.net/browse/DL-174)

Activate either a book card or its ⋮ control once. Both open the same [details panel](DL-32-book-display-and-statistics.md#rq-158) directly. B6 supersedes the B5 intermediate menu. Include **Vedi lo scaffale / View shelf** and place [Modifica / Edit](DL-11-core-book-management.md#rq-068) and [Elimina / Delete](DL-11-core-book-management.md#rq-069) at the bottom.

The shelf ⋮ opens shelf actions without entering the shelf. Check the [separate rename gesture protection](DL-29-shelf-management.md#rq-113) in Scenario B.

<a id="rq-138"></a>
### RQ-138 — Use consistent in-app confirmation dialogs rather than native browser alerts

[Jira DL-175](https://myspace-a.atlassian.net/browse/DL-175)

Use consistent in-app confirmation dialogs in place of native browser alerts.

Back, close and **Annulla / Cancel** act on the top layer first. Exit an unchanged form immediately. For a changed draft, focus **Continua a modificare / Keep editing**. Returning preserves every entry. **Scarta / Discard** drops only the book draft. Explain that an [independently saved shelf](DL-29-shelf-management.md#rq-107) will remain.

**Check** each exit route with and without edits. Confirm deletion and other destructive operations separately under the [P01 safeguards](../../architecture/R2-BOOK-AND-SHELF-MODEL.md).

[B8 approved layout · IT · simulated discard dialog retaining Casa](assets/DL-10/b8-keep-shelf.png)

<a id="rq-139"></a>
### RQ-139 — Allow users to dismiss expandable interface elements without refreshing the application

[Jira DL-176](https://myspace-a.atlassian.net/browse/DL-176)

Let users close open menus and panels without reloading the application.

Collapse expanded controls in place. Closing details returns focus to the opener at the same browsing position. Check that selections, [functions and data](#rq-140) survive dismissal.

<a id="rq-140"></a>
### RQ-140 — Preserve existing library functionality and data when changing the user interface

[Jira DL-177](https://myspace-a.atlassian.net/browse/DL-177)

Preserve existing library functions and stored data through interface changes.

<a id="rq-141"></a>
### RQ-141 — Provide consistent and accessible interaction patterns across the application

[Jira DL-178](https://myspace-a.atlassian.net/browse/DL-178)

Use consistent, accessible controls and interactions across views, including touch and keyboard use.

Give each field a permanent label. Explain the required marker with **\* Campi obbligatori / \* Required fields**. Name icon controls accessibly. Aim for touch targets around 48 CSS pixels where practical. Provide keyboard equivalents, visible focus and a logical tab order. Contain focus in modal dialogs and return it on dismissal.

**Check** with a screen reader, increased text and keyboard. Tab through the controls, use Enter to activate and Escape to dismiss where applicable, then repeat dismissal with Android Back. Keep **Salva / Save** and **Annulla / Cancel** reachable above the virtual keyboard. On invalid submission focus the first invalid field and announce its associated inline error.

<a id="rq-142"></a>
### RQ-142 — Provide clear visual feedback for loading successful operations warnings and errors

[Jira DL-179](https://myspace-a.atlassian.net/browse/DL-179)

Indicate when work is in progress and distinguish successful outcomes, warnings and errors.

Use translated text, visual cues and accessible announcements for every state. Colour alone is insufficient. While saving, show progress and disable repeat submission.

**Check** a double tap with a delayed local write. Expect one copy. Only after commit announce **Libro salvato / Book saved**, update counts and reveal the copy on its destination shelf or offer **Vai al libro salvato / Find saved book**. Force a failed write. Keep the draft and old counts, explain the error and offer **Riprova / Retry**. Retrying successfully adds exactly one copy. Compare a [nonblocking warning](DL-11-core-book-management.md#rq-071) and a [lookup delay](DL-27-online-book-search-and-capture.md#rq-096).

[B8 approved layout · IT · simulated failed save with the draft ready to retry](assets/DL-10/b8-retry.png)
