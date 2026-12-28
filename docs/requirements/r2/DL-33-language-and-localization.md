# DL-33 — Language and Localization

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D4–D6 bilingual labels and D6.7–D6.8 installation-local preferences.

## Requirements

All requirements below belong to the Scenario A foundation.

<a id="rq-169"></a>
### RQ-169 — Support an Italian user interface

[Jira DL-206](https://myspace-a.atlassian.net/browse/DL-206)

Provide the application interface in Italian.

**Check** all five [Italian panels](DL-10-application-layout-and-navigation.md#italian) and [exception paths](DL-10-application-layout-and-navigation.md#exceptions-and-implementation-handover), including failed save and recovery. Expect Italian controls and feedback throughout, with no unintended English messages.

<a id="rq-170"></a>
### RQ-170 — Support an English user interface

[Jira DL-207](https://myspace-a.atlassian.net/browse/DL-207)

Provide the application interface in English.

**Check** the five [English panels](DL-10-application-layout-and-navigation.md#english) and the same [exceptions](DL-10-application-layout-and-navigation.md#exceptions-and-implementation-handover). Compare available actions, intent, counts and outcomes step by step with Italian. The same saved copy must be easy to find.

<a id="rq-171"></a>
### RQ-171 — Allow users to select and change the application language

[Jira DL-208](https://myspace-a.atlassian.net/browse/DL-208)

Let users choose the interface language and switch languages later.

Switch mid-draft and back. Keep the current screen, entered fields, selected shelf and browsing criteria. Apply the new interface language in place. P02 sets no initial UI language.

<a id="rq-172"></a>
### RQ-172 — Translate application labels buttons dialogs messages and navigation elements

[Jira DL-209](https://myspace-a.atlassian.net/browse/DL-209)

Use the selected language for labels, buttons, dialogs, messages and navigation throughout the app.

**Check** empty states, progress, validation, warnings, errors, confirmations, accessible names and [predefined labels](#rq-173) in both languages, including after a switch. Check singular and plural with **1 libro / 1 book** and **2 libri / 2 books**.

<a id="rq-173"></a>
### RQ-173 — Translate predefined book attribute values according to the selected UI language

[Jira DL-210](https://myspace-a.atlassian.net/browse/DL-210)

Display predefined book values in the selected interface language while keeping their stored meaning consistent.

Switch a new manual draft to English. Its book language must change label from **Italiano** to **Italian** while retaining `it`. Verify **Da leggere / To read** still represents `to_read`.

<a id="rq-175"></a>
### RQ-175 — Preserve user-entered library information when changing the UI language

[Jira DL-212](https://myspace-a.atlassian.net/browse/DL-212)

Leave user-entered catalogue data unchanged when the interface language changes.

Verify that Studio, Viaggi, La città di carta and Marta Galli survive a round trip unchanged in both drafts and saved records.

<a id="rq-176"></a>
### RQ-176 — Retain the selected application language across sessions

[Jira DL-213](https://myspace-a.atlassian.net/browse/DL-213)

Use the selected language again when the user reopens the app.

On reopening, also restore [chip visibility](DL-12-library-search-filtering-and-sorting.md#rq-148), [side index visibility](DL-12-library-search-filtering-and-sorting.md#rq-151) and [both card switches](DL-32-book-display-and-statistics.md#rq-159). Keep these settings and UI language local to the installation. Exclude them from exchange, backup and sync. Restore and sync must preserve the receiving installation’s choices.

<a id="rq-177"></a>
### RQ-177 — Use a consistent maintainable localization mechanism across Features

[Jira DL-214](https://myspace-a.atlassian.net/browse/DL-214)

Use a shared, maintainable approach to translations across Features.

**Check** one shared message catalogue across Features for missing Italian or English keys and equivalent placeholders. After setup, switch languages offline and repeat validation and recovery. Compare stored codes before and after. Inspect the catalogue and data directly. Screenshots cannot establish maintainability. B8 string substitution prescribes no implementation or dependency.
