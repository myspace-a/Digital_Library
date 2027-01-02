# Digital Library R2 | Book and shelf model

**P01 · M0 · [DL-232](https://myspace-a.atlassian.net/browse/DL-232) · 26 December 2026**

Owner-approved architecture decisions D1–D8, consolidated for documentation review on `release-2`. This specification records intended behaviour. Publication, implementation, operational evidence and owner acceptance of the published result are separate steps. [DL-37](https://myspace-a.atlassian.net/browse/DL-37) remains closed. Scenario A is a Test milestone. R1 remains in Production until the single Scenario B release passes acceptance and receives explicit authorisation.

## Scope and traceability

| Decisions | Authoritative Feature and baseline | What P01 settles |
|---|---|---|
| D1–D3 | DL-23 RQ-004/005, DL-11 RQ-076, DL-29 RQ-107–112 | Identity, membership and atomic shelf operations |
| D4–D5 | DL-11 RQ-070/079, supporting RQ-067–077/099, DL-12 RQ-155/156 | Fields, defaults, series and bilingual catalogue |
| D6 | DL-13 RQ-020, DL-9 RQ-033, DL-25 RQ-047, DL-26 and DL-14 | Exchange, migration, recovery and manual sync |
| D7 | DL-23 RQ-006, DL-25 RQ-047, RQ-017/062/182 | Compatibility and upgrades |
| D8 | DL-23 RQ-192, RQ-009/010/094/097/194 | Isolation and protection boundaries |

Read with [requirements](../requirements/r2/README.md), [migration](Data%20Migration%20strategy.md), [backup](Back%20up%20strategy.md) and [package guide](../project-management/R2-PACKAGE-GUIDE.md). One active user on one device at a time. IndexedDB is the offline working copy. No racks, simultaneous editing, automatic merging or new cloud provider approval.

## D1–D3 | Book, shelf and identity

```mermaid
erDiagram
    SHELF ||--o{ BOOK : contains
    SHELF {
        string id PK
        string name
    }
    BOOK {
        string id PK
        string shelfId FK
        string title
        string isbn
    }
```

The diagram shows identity fields only. Logical names describe the contract. Physical store names and indexes belong to P05. Each shelf has a permanent UUID and a trimmed, non-empty name. Match names case-insensitively. A shelf may be empty. Every saved book references exactly one existing shelf by UUID. The application validates relationships in the same atomic write as the changes.

Generate UUID v4 locally for each new book or shelf, including new R1 records. Preserve valid imported R2 UUIDs, including valid unknown identifiers on approved creation. IDs survive edits, moves, native restore and sync. Never intentionally recycle deleted IDs. ISBN is optional and non-unique.

| Owner review case | Required result |
|---|---|
| Old edition without ISBN | Create the record with a UUID and null ISBN. Adding an ISBN later leaves its UUID intact. |
| Rename Studio to Biblioteca | Change the shelf name once. All books keep their shelf UUID and immediately display Biblioteca. |
| Blank R1 shelf | Fill the working Excel copy manually with a real destination, such as Da sistemare. Report and exclude unresolved rows. No automatic fallback or reserved shelf. |

From a shelf, preselect it for creation and allow changes. Else require explicit selection. Keep the existing assignment when editing unless changed. No remembered or default shelf. Create a shelf before saving the first book if necessary.

Confirm deletion of empty shelves, including the last empty one. To remove a populated shelf offer a confirmed merge into a different existing shelf or cancel. If none exists, create a destination first. A rename colliding with an existing name offers merge or another name. Reassign all books and remove the source shelf atomically, retaining destination and book IDs. No book deletion or merging. Apply DL-5 safeguards when applicable.

## D4–D5 | Field dictionary and exchange order

Use Unicode text. Trim exterior whitespace, preserve interior spacing, punctuation, accents, case and leading zeros. Never truncate or silently reformat. Blank optional text becomes null. Preserve user text across UI language changes. The table gives the Scenario B Books export order. Export every column as text. Use supported headers to read files regardless of position.

| Column | Italian / English | Logical field | Rule |
|---|---|---|---|
| A | Titolo / Title | title | Mandatory nonblank text |
| B | Autore / Author | author | Optional text. No invented stored author |
| C | Scaffale / Shelf | shelf name | Required in Excel. Derive from shelfId for display |
| D | Serie / Series | series | Optional text |
| E | Volume / Volume | volume | Optional text, including 01, 1.5, IV and 12A |
| F | Genere / Genre | genres | Distinct code collection, Scenario B |
| G | Lingua / Language | language | Language code |
| H | Formato / Format | format | One format code per copy |
| I | Stato lettura / Reading Status | status | Reading code |
| J | Posseduto / Ownership | ownership | Ownership code |
| K | Editore / Publisher | publisher | Optional text |
| L | ISBN / ISBN | isbn | Optional normalized text |
| M | Copertina / Cover Image | coverUrl | Optional URL, separate from cached image |
| N | ID Libro / Book ID | id | Permanent UUID |
| O | ID Scaffale / Shelf ID | shelfId | Mandatory internal reference |

**Series and Volume.** Independent and optional, including a volume without a named series. Allow repeated combinations. No series entity. Group trimmed series without case distinctions within author, preserving original text. Keep books lacking author or series accessible. Natural order for numbered volumes where volume sorting applies. RQ-155 retains Author → Series → Title. Detailed mixed-volume ordering belongs to UX refinement.

**ISBN.** Remove spaces and hyphens, uppercase terminal x, preserve leading zeros and original ISBN-10 or ISBN-13 representation. Format and check-digit failures warn without blocking save or import. Equivalent forms can match but a changed stored representation is an edit. D6.8d supersedes D4.3b on duplicates. Permit multiple copies. Duplicate ISBN warnings and conflict handling during ordinary creation and editing are deferred under RQ-078. Keep import checks and warnings.

**Cover.** Preserve URL. Cache a replaceable thumbnail locally where permitted. Show a placeholder offline if missing. Keep a valid cached image during temporary failures, invalidate on URL change or removal and clean up unused images. Cache failures never block book operations. See D6 for replacement rules.

### Controlled vocabulary

| Field | Code | Italiano | English |
|---|---|---|---|
| Language | it | Italiano | Italian |
| Language | en | Inglese | English |
| Language | fr | Francese | French |
| Language | de | Tedesco | German |
| Language | es | Spagnolo | Spanish |
| Language | other | Altra lingua | Other language |
| Language | unknown | Non specificata | Unspecified |
| Format | paper | Cartaceo | Paper |
| Format | ebook | Ebook | Ebook |
| Format | audiobook | Audiolibro | Audiobook |
| Format | unknown | Non specificato | Unspecified |
| Status | to_read | Da leggere | To read |
| Status | reading | In lettura | Reading |
| Status | read | Letto | Read |
| Status | unknown | Non specificato | Unspecified |
| Ownership | owned | Posseduto | Owned |
| Ownership | lent_out | Dato in prestito | Lent out |
| Ownership | borrowed | Preso in prestito | Borrowed |
| Ownership | not_owned | Non posseduto | Not owned |
| Ownership | unknown | Non specificato | Unspecified |

Manual defaults are it, paper, to_read and owned. Recognised online book language overrides Italian, unsupported known languages map to other, and missing language leaves Italian editable. Reliable online format overrides Paper. Reading status is personal and may change freely. Lent-out books remain owned. No loan tracking. Missing Excel controlled values become unknown, independently of manual defaults.

**Ownership statistics.** [RQ-165](../requirements/r2/DL-32-book-display-and-statistics.md#rq-165) counts only `owned` plus `lent_out`. [RQ-166](../requirements/r2/DL-32-book-display-and-statistics.md#rq-166) shows `lent_out` and `borrowed` separately. For example, 450 `owned`, 15 `lent_out`, 8 `borrowed`, 25 `not_owned` and 2 `unknown` give **500 total, 465 owned, 15 lent out and 8 borrowed**. The owned and lent-out counts overlap.

### D5 catalogue | 50 approved values

No primary genre, independent Genre UUID or custom entry in R2. Store distinct stable codes. The display language selects labels. Classifications can mix literary genres, forms and broad categories. Do not infer genres from arbitrary provider subjects. Scenario A may omit genres. Scenario B reads absent legacy genres as [] without a rewrite solely for that property. Reject unsupported newer input in A where data could be lost.

| # | Code | Italiano | English |
|---|---|---|---|
| 1 | general_fiction | Narrativa generale | General fiction |
| 2 | literary_fiction | Narrativa letteraria | Literary fiction |
| 3 | historical | Romanzo storico | Historical fiction |
| 4 | mystery | Giallo | Mystery |
| 5 | thriller | Thriller | Thriller |
| 6 | crime | Poliziesco | Crime fiction |
| 7 | adventure | Avventura | Adventure |
| 8 | science_fiction | Fantascienza | Science fiction |
| 9 | fantasy | Fantasy | Fantasy |
| 10 | horror | Horror | Horror |
| 11 | romance | Romanzo rosa | Romance |
| 12 | dystopian | Distopico | Dystopian fiction |
| 13 | humour | Umoristico | Humour |
| 14 | spy | Spionaggio | Espionage |
| 15 | noir | Noir | Noir |
| 16 | psychological_fiction | Romanzo psicologico | Psychological fiction |
| 17 | poetry | Poesia | Poetry |
| 18 | drama | Teatro | Drama |
| 19 | short_stories | Racconti | Short stories |
| 20 | anthology | Antologia | Anthology |
| 21 | comics | Fumetti | Comics |
| 22 | graphic_novel | Graphic novel | Graphic novel |
| 23 | manga | Manga | Manga |
| 24 | fairy_tales | Fiabe | Fairy tales |
| 25 | fables | Favole | Fables |
| 26 | myths_legends | Miti e leggende | Myths and legends |
| 27 | diary | Diario | Diary |
| 28 | correspondence | Epistolario | Letters and correspondence |
| 29 | essay | Saggistica | Essays |
| 30 | biography | Biografie e autobiografie | Biography and autobiography |
| 31 | history | Storia | History |
| 32 | philosophy | Filosofia | Philosophy |
| 33 | psychology | Psicologia | Psychology |
| 34 | politics_society | Politica e società | Politics and society |
| 35 | religion_spirituality | Religione e spiritualità | Religion and spirituality |
| 36 | science | Scienze | Science |
| 37 | mathematics | Matematica | Mathematics |
| 38 | nature_environment | Natura e ambiente | Nature and environment |
| 39 | technology | Tecnologia | Technology |
| 40 | computing | Informatica | Computing |
| 41 | medicine_health | Medicina e salute | Medicine and health |
| 42 | economics | Economia | Economics |
| 43 | finance | Finanza | Finance |
| 44 | management | Management | Management |
| 45 | law | Diritto | Law |
| 46 | education | Educazione e pedagogia | Education and pedagogy |
| 47 | arts_leisure_lifestyle | Arte, tempo libero e vita pratica | Arts, leisure and practical living |
| 48 | classics | Classici | Classics |
| 49 | children | Letteratura per bambini | Children's literature |
| 50 | young_adult | Narrativa per ragazzi | Young adult |

## D6.1–D6.4 | Excel exchange

Always export Books / Libri, Shelves / Scaffali and Metadata in one XLSX. Require only Books and the Title and Shelf headers on import. Those two values are mandatory on each book row. UUID columns may be omitted. A missing column differs from an explicitly empty cell. Before complete replacement, identify omitted business columns and warn explicitly of lost information. No selective field updates. Preserve all records outside the imported set.

**Shelves.** Export all shelves, even empty ones, as Shelf / Scaffale followed by Shelf ID / ID Scaffale. Resolve both sheets together. Combine consistent references. Propose creation of shelves present only in Books or only in Shelves, including imports without a Shelves sheet. A consistent name and UUID resolve to one shelf. With no ID, match by trimmed case-insensitive name or propose creation with a new UUID. Preserve a valid unknown ID on approved creation if the name is also new. A known ID with a different name, known name with a different ID or inconsistent cross-sheet references require explicit resolution before use. Offer name versus ID destination where valid, or exclusion. Report malformed IDs and exclude affected rows. Never infer a rename, deletion or merge from Excel. Missing shelf text remains invalid even with an ID.

**Metadata.** Use two columns Property and Value with these eight fixed keys in either language.

| Property | Meaning |
|---|---|
| Application | Digital Library |
| ApplicationVersion | Producer version |
| ExcelFormatVersion | Positive integer for workbook compatibility |
| ExportDateTime | UTC timestamp |
| ExportLanguage | IT or EN |
| SourceEnvironment | Originating environment |
| BookCount | Original book count |
| ShelfCount | Original shelf count |

Manually edited counts give informational warnings. Age alone is no error. Missing Metadata invokes structural validation. Reject unsupported format versions and known Test/Production mismatches. No credentials, account identifiers, device details, provider paths or internal database/backup configuration.

**Value conversion.** Export labels in the active UI language. Accept Italian and English headings and either language's values, even mixed, and approved internal codes. Trim and compare case-insensitively without stripping accents. Never translate user text. Blank optional text becomes `null`, blank Genre becomes an empty collection (`[]`) and missing controlled fields become `unknown`. Export unspecified controlled values with translated labels. Separate genre labels with a semicolon and space, sort alphabetically in the export language, trim individual inputs, ignore duplicates and order. A comma can be part of a label. Any unsupported controlled value or genre excludes the entire affected row with the original input, field, row and reason reported.

**Unknown columns.** Identify unknown columns in the preview and require explicit user acknowledgement that their contents will be omitted before proceeding. Final import approval can serve as acknowledgement if it makes the omission explicit. No extra dialog is required. Interactive custom mapping remains deferred.

### D6.5 | Identity and conflict workflow

Validate, resolve shelves, detect incoming duplicates, match to the library, compare business fields, preview, apply owner choices and obtain final approval before any write. Protect risky operations under DL-5. Commit accepted books and associated shelves atomically. Cancellation, failure or interruption leaves the previous library intact. Never delete absent books.

| Input | Required action |
|---|---|
| Existing valid Book ID | Use that identity even if ISBN differs. Skip identical business data. Otherwise classify as UUID-confirmed conflict. |
| Valid unknown Book ID | Preserve on approved creation. Shared ISBN cannot overwrite another UUID. |
| Malformed Book ID | Exclude and report. Never fall back to ISBN. |
| No ID, identical existing record | Skip without creating a duplicate. |
| No ID, changed data, one matching valid ISBN candidate and matching title | Eligible for explicit replacement in a separate potential-match group. Preserve local UUID. |
| No ID, ambiguous ISBN, conflicting title or uncertain identity | Exclude from replacement. Report for external correction. |
| Incoming book, existing candidate or both lack a usable ISBN | After skipping identical records, review matching title and author, or title alone where author is unavailable. Replacement requires a valid matching Book UUID. |
| Distinct valid ISBNs | Normally separate editions. Compare equivalent ISBN-10/13 for candidate identification first. |
| No ID and no matching candidate | Create a fresh UUID on approved import. |

Candidate comparisons ignore case and exterior whitespace, retain accents and punctuation, and use no fuzzy matching. An invalid ISBN triggers a non-blocking warning and never establishes identity on its own. For comparison of business information, preserve case, punctuation, formatting and normalized stored ISBN length. Compare resolved shelf UUIDs, internal codes, genre sets and trimmed URL. Exclude technical metadata and thumbnails. A case correction or equivalent ISBN-10 to ISBN-13 edit is a difference. Localised labels, genre order and ISBN separators alone are not.

**Within one file.** Identical repeated UUID rows process once with redundant rows reported. Exclude every member of conflicting same-ID groups, ambiguous identical ID-less duplicates, conflicting ID-less rows sharing ISBN and incompatible updates targeting one local book. Preserve different UUIDs even with identical ISBNs and warn on import. Results must be row-order independent.

**Owner choices.** Separately for confirmed conflicts and eligible potential matches, offer Replace all, Keep/Skip all or Stop entire import. Before deciding, allow independent XLSX comparison export with source row, book ID, title, field, existing and incoming values. Preserve this opportunity even if cancelling. Ambiguous groups permit report, skip or stop only. Individual in-app book conflict decisions are deferred by the P01 refinement to RQ-026. For controlled bulk updates use a fresh complete export, keep UUIDs and all business columns, edit only required values and check the report for stale changes. Provide mobile summary and exportable detailed log of counts, actions, warnings, errors and excluded rows.

**Cover precedence.** Compare first. For new imports only, when URL is missing, attempt shared lookup where online and permitted. Record successful enrichment. Preserve supplied URLs. Existing replacements use incoming URL exactly, including intentional clearing and missing-column protection. Never enrich retained or skipped records. Native restore and sync preserve permanent URLs exactly. Cache rebuilding is separate.

### D6.6 | R1 preparation and reconciliation

Use a complete preserved export, independent recovery copy and working spreadsheet. Target an empty R2 library. R1 Libri maps by the headers in the dictionary regardless of order. R1 has no Genre or R2 IDs. Preserve source volume text as available. Document excluded unsupported data and all corrections. Handle blank shelves manually. R1 exports omit empty shelves, so inventory them in R1 and add them to the optional sheet or recreate them manually. Resolve duplicate groups before counting copies as migrated.

The following seven aliases are exhaustive additions to the current vocabulary. Accept on all Excel imports in the specified field only. Export current R2 labels only.

| Field | Legacy input | Code | Italiano | English |
|---|---|---|---|---|
| Language | Français | fr | Francese | French |
| Language | Deutsch | de | Tedesco | German |
| Language | Español | es | Spagnolo | Spanish |
| Format | Paperback | paper | Cartaceo | Paper |
| Reading Status | Si | read | Letto | Read |
| Reading Status | Sì | read | Letto | Read |
| Reading Status | X | read | Letto | Read |

Reject both In prestito and On loan as ambiguous ownership. Correct manually to Dato in prestito, Preso in prestito or Non specificato. Reject undocumented shortcuts such as Yes, 1 or Hardcover in the relevant fields. Correct and repeat as needed.

Preserve the R1 library, original export and independent backup until verification. Rehearse in Test with synthetic data. Compare source, prepared file and fresh R2 export independently, including per-shelf counts, empty shelves, warnings, original and generated identities, transformations, exceptional records and legitimate cover enrichment. Reconcile all source rows with final outcomes. Explain and obtain acceptance of every discrepancy or correct it. An accounted-for exclusion alone does not establish successful migration. Permit corrected incremental imports or protected, explicitly confirmed erase and full restart. No dedicated reconciliation engine.

## D6.7–D6.8 | Native files and consistency

Use UTF-8 JSON without compression. Each file has metadata, library (shelves and books arrays), and integrity. Each service holds a complete independent snapshot using the same permanent fields, including nulls, original UUIDs, valid shelf links, empty shelves, internal codes, genre arrays when supported and cover URLs. Keep providers, operations, storage areas, retention and recovery procedures logically independent. Never accept renamed sync files as backups. Excel remains independent.

| Mandatory metadata | Value or rule |
|---|---|
| application | DigitalLibrary |
| fileType | backup or sync, matching operation |
| applicationVersion | Identifiable originating application version |
| formatVersion | Positive integer for this file purpose |
| createdAt | UTC timestamp |
| environment | Originating environment, validated against destination |
| bookCount | Exact books array length |
| shelfCount | Exact shelves array length |
| backupId, backupReason | Backup only, unique UUID and one code below |
| snapshotId | Sync only, new UUID for each new upload snapshot |

| Backup reason code | Existing qualifying operation |
|---|---|
| manual | User request |
| before_import | Import |
| before_migration | Migration |
| before_sync | Destructive sync replacement |
| before_bulk_delete | Qualifying bulk deletion |
| before_erase | Full erasure |
| before_other_replacement | Other substantial replacement |

Codes do not add triggers. Follow DL-5 safeguards, including provider failure handling and retaining five valid backups. Validate a new one before removing an older one. Restore by exact application version, supported backup format, explicit confirmation and successful protective Excel export before in-place replacement. Only a separate verified-empty recovery destination may skip that export. Never treat unreadable data as empty. Preserve historical backups. Verify independent retrieval and recovery on another device. Keep sync off until the owner verifies recovery and explicitly enables it.

Manual sync compares actual datasets before writes. Show differences and allow upload, download or cancellation. Never choose by timestamp, counts or snapshot ID. Never merge. Protect divergent copies before destructive replacement. Preserve previous valid cloud data on failed upload. Block sync from unreadable local data. Apply downloaded replacements atomically.

**Integrity.** Use integrity.algorithm = SHA-256 and integrity.checksum over the defined metadata and complete library, excluding integrity. Before implementing file interchange, document a deterministic byte representation, digest encoding and cross-device test vectors. These details are pending. A checksum detects accidental corruption and provides no proof of origin. Validate readability, required fields and types, purpose, checksum, versions, environment, counts, unique valid IDs, shelf name uniqueness, relationships, mandatory fields and allowed codes. Reject the entire native file on mandatory failure, with no silent repair or partial writes. Invalid ISBN check digits and shared ISBNs remain allowed. Distinguish approved schema omissions from incomplete files.

Keep UI language, local preferences, transient state, provider configuration, diagnostic history and thumbnails installation-local. Preserve local settings during restore or sync. Configure provider access independently. Never transfer tokens or credentials. Book language remains part of the library.

## D7 | Version and recovery contract

| Identifier | Rule |
|---|---|
| Application | Major.Minor.Patch. Identify running version offline and online. Distinguish Test builds, trace to commit, retain an unambiguous recovery identifier. Examples 2.0.0-alpha.1, 2.0.0-beta.1, 2.0.0-rc.1 and 2.0.0 are illustrative. |
| IndexedDB schema | Independent increasing positive integer. Validate existing data, migrate supported versions sequentially and atomically, verify resulting data and preserve IDs. Abort on failure. Older builds refuse to modify newer schemas. Never erase on error. |
| XLSX format | Independent positive integer. Support current, documented older formats and manually prepared R1. Check structure without metadata. Reject unsupported versions and guard against silent loss. |
| Backup format | Independent positive integer. Require exact application version plus supported format. Even a patch mismatch prevents direct restore. |
| Sync format | Independent positive integer. Different application versions may interoperate only with supported structure and semantics in the chosen direction. Reject otherwise. |

**Upgrade safeguards.** Under [DL-86 Decision 3.6](https://myspace-a.atlassian.net/browse/DL-86), assess potentially risky schema and application upgrades ([RQ-006](../requirements/r2/DL-23-local-database-and-data-model.md#rq-006), [RQ-016](../requirements/r2/DL-24-offline-operation-and-pwa.md#rq-016) and [RQ-017](../requirements/r2/DL-24-offline-operation-and-pwa.md#rq-017)) against the existing [DL-5 safeguards](Back%20up%20strategy.md) in [RQ-049](../requirements/r2/DL-25-backup-management.md#rq-049). No new trigger or universal pre-upgrade backup applies. Trigger thresholds and upgrade sequencing remain pending refinement.

Review all affected formats when shared semantics change. Change technical versions when compatibility changes, never reuse an identifier for incompatible structures or reset numbering for release. No general historical format conversion. Before release document how to obtain and run builds needed by retained backups. Recover with the matching build in a suitable isolated destination, verify and then follow supported upgrades. Code rollback does not restore data.

## D8 | Isolation and credentials

| Environment | Data and access | Proposed database name |
|---|---|---|
| Development VM | Synthetic or isolated development fixtures | digital-library-r2-dev |
| Cloudflare preview | Disposable Test data only | digital-library-r2-preview |
| Cloudflare Test | Dedicated disposable library | digital-library-r2-test |
| GitHub Pages Production | Personal library, R1 protected until authorised release | digital-library-r2-prod |

Require explicit runtime identification. Unknown runtimes disable cloud operations. Keep distinct origins for Test and Production. Database names add separation within an origin, they cannot prevent access by other same-origin applications. Review shared Production-origin applications. Preserve R1 browser storage, never auto-migrate or erase it. Do not equate inaccessible storage with an empty database.

Use separate Test and Production authentication configurations, sync files, backup areas and permissions. Prefer dedicated Test account or demonstrate equivalent isolation before cloud testing. Different folder names alone are inadequate. Prevent cross-environment access and reject mismatched native data, including renamed files. Reject known Test/Production mismatches in XLSX both ways. Metadata-free spreadsheets need normal validation, origin-appropriate data and explicit approval. Metadata alone cannot enforce permissions.

Use HTTPS, private user-controlled provider storage, restricted device access and minimum necessary permissions. Keep public client identifiers environment-specific. Never ship permanent usable secrets in frontend code, builds or Git. Prefer short-lived access tokens in memory. Never persist refresh tokens in ordinary browser storage or collect provider passwords. Stop affected operations on revoked or expired access and request reauthorisation. Preserve offline work and enforce existing backup safeguards. No application password, extra encryption keys or app-layer encryption in R2. Anyone obtaining unencrypted exported bytes may read them. Protect exported files and recovery copies privately.

Send only necessary lookup inputs to permitted catalogue providers. Never send the complete library, shelf assignments, reading history or ownership details to catalogue services. Restrict technical logs to necessary version, environment, operation, counts and sanitised errors. Exclude credentials, tokens, private record data, complete files and sensitive provider responses. Protect user-requested reports separately. P03 must establish provider eligibility, narrow access, independent retrieval and isolated evidence. Google Drive backup permission remains unresolved independently of sync. No provider, backend or credential mechanism is approved by this model.

## P05 local implementation · DL-241

The [database module](../../src/r2/database.js) implements the Scenario A working
copy for D1–D3 and D8. [M1 evidence](../testing/r2/M1.md) records local validation.
It is independent of the R1 entry point, service worker, providers and UI.

- Schema 1 uses books and shelves keyed by id. The runtime selects the D8 database
  name from the current URL. Production and unknown locations refuse access in P05.
- Await `read()` for a validated snapshot with books and shelves arrays. Await
  `write(changes)` for the committed rows in request order. Each change has op
  (addShelf, editShelf, addBook or editBook) and data. Edits require a separate id.
  Creates generate IDs internally. Save a new shelf first to obtain its ID.
- Each write copies the submitted batch, checks the existing snapshot, then applies
  changes in one read-write transaction spanning both stores. Validation scans
  the full library for simplicity. Measure on representative mobile data before
  optimising. Do not use this creation API to import or restore existing IDs.
- The module accepts the Scenario A fields above, uses manual defaults and rejects
  unsupported fields. Pass null to clear optional text. Blank ISBN becomes null.
  ISBN warnings, translations and confirmations belong to user-facing workflows.
- Handle LibraryError by its message code. INVALID, DUPLICATE_ID and DUPLICATE_SHELF
  reject input. UNAVAILABLE, UNREADABLE, NEWER_SCHEMA, QUOTA and ABORTED require
  stopping the affected operation. Preserve drafts and existing data. Never present
  a failed read as an empty library. No deletion, automatic repair or upgrade path
  is exposed. P06 should use this shared boundary and extend it for approved
  shelf actions with their safeguards and rollback tests.

## Review and validation handoff

| Work | Required evidence before claiming success |
|---|---|
| P05–P06 | Disposable offline save, reopen, UUID stability without ISBN, safe rename, merge rollback, first and last shelf behaviour, rejected dangling links and isolation from R1. |
| P10 | Round-trip 500 unchanged records with zero changes, including bilingual equivalents, optional fields, duplicate ISBNs and genre ordering where supported. Test stale exports, withheld columns, alias rejection, conflict report before cancellation and row-order independence. |
| P13 | Reconcile prepared synthetic R1 input against fresh export including accented names, blank and empty shelves, repeated copies, legacy ownership, leading zeros and cover changes. |
| P15–P17 | Prove provider eligibility, retrieval, exact-version second-device restore, integrity failures, interruption, cancellation, no credential leakage, revoked access, isolated Test and failed-upload continuity. |
| Scenario B and release | Verify 50 classifications, unsupported downgrade protection, identifiable running build, upgrade failure preservation, recovery continuity and explicit release authority. |

### Cover reimport

1. Import a new book with a valid unique ISBN, no Book UUID and an empty Cover cell. A permitted lookup supplies a cover URL. Report the enrichment.
2. Reimport the original row with the same title and ISBN, no UUID and the empty Cover cell. Report the URL difference as an eligible potential-match conflict before approval. Offer the independent field-level XLSX comparison before the bulk decision.
3. Keep preserves the URL. Approved complete replacement clears it without another lookup. Stop leaves the library unchanged. If the Cover column is missing, warn explicitly about information loss before replacement.
4. As a separate check, reimport a fresh unchanged R2 export containing the URL. Expect zero changes.

### Open dependencies

P05 needs the approved isolation rules and a verified disposable environment. P03 provider permission and technical feasibility, deterministic checksum bytes and digest encoding, divergent cloud-copy protection, matching build retrieval, independent recovery evidence and exact UI details remain downstream work.

## Deferred and future enhancements

Jira owns backlog and allocation. This table records decision traceability only. None of these candidates has a committed release. RQ-078 belongs to the original 39 deferred requirements. RQ-195–197 were added after the 194-requirement baseline. The live inventory contains 197 real requirements, including 42 outside R2, excluding DL-16 / RQ-000 test data. R2 retains 144 Scenario A requirements plus 11 Scenario B additions.

| Requirement | Jira | Owning Feature | Source and boundary |
|---|---|---|---|
| RQ-195 | [DL-233](https://myspace-a.atlassian.net/browse/DL-233) | DL-11 | D5.3b. Custom genres alongside the 50 predefined values. Future refinement of reuse, duplicate handling, maintenance, language and exchange. |
| RQ-196 | [DL-234](https://myspace-a.atlassian.net/browse/DL-234) | DL-13 | D6.4c. Interactive mapping of unsupported values across occurrences in the same field during an import. Persistence undecided. R2 excludes invalid rows and reports errors. |
| RQ-197 | [DL-235](https://myspace-a.atlassian.net/browse/DL-235) | DL-13 | D6.5a.1. Individual keep or complete replacement decisions alongside bulk choices. No approval for selective field merging. |
| RQ-078 | [DL-115](https://myspace-a.atlassian.net/browse/DL-115) | DL-11 | D6.8d. Existing deferred ordinary duplicate ISBN detection. Consider non-blocking Cancel or Save anyway separately from advanced resolution. Preserve invalid ISBN warnings and Excel duplicate checks in R2. |
