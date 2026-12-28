# R2 Requirements Index

[DL-37 Decision 4](https://myspace-a.atlassian.net/browse/DL-37) defines the release scope. See [DL-37 Decisions 1–6](../../project-management/DL-37-R2-DECISIONS.md) for the approved roadmap and rationale. R1 stays in Production throughout development.

- **Scenario A** covers 144 foundational requirements for development and validation in Test only.
- **Scenario B** includes all of A plus 11 additions. These 155 requirements form the single approved R2 production scope. Release requires successful final acceptance testing and explicit project-owner authorisation.
- **Scenario C** enhancements are individual post-R2 candidates. No future release is committed.

Each Feature lists its Scenario B additions separately from the foundation where applicable. These initial specifications support progressive [refinement and approval](../../JIRA_ISSUE_USAGE.md#9-sources-of-truth-and-update-process). Inclusion alone does not establish implementation or verification.

The [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) (DL-232 · P01) defines shared identity, fields, exchange, recovery and isolation rules. Start with its diagram and three review cases.

For P02, follow the [shared mobile patterns and bilingual storyboard](DL-10-application-layout-and-navigation.md#p02) or open the [approved B8 prototype guide](../../prototypes/r2/README.md) for local review.

## DL-8 — Foundation and Architecture

- [DL-23 — Local Database and Data Model](DL-23-local-database-and-data-model.md)
- [DL-24 — Offline Operation and PWA](DL-24-offline-operation-and-pwa.md)

## DL-19 — Data Management and Protection

- [DL-13 — Excel Import and Export](DL-13-excel-import-and-export.md)
- [DL-9 — R1 to R2 Data Migration](DL-9-r1-to-r2-data-migration.md)
- [DL-14 — Cloud Synchronisation](DL-14-cloud-synchronisation.md)
- [DL-25 — Backup Management](DL-25-backup-management.md)
- [DL-26 — Restore and Disaster Recovery](DL-26-restore-and-disaster-recovery.md)

## DL-20 — Library Management

- [DL-11 — Core Book Management](DL-11-core-book-management.md)
- [DL-27 — Online Book Search and Capture](DL-27-online-book-search-and-capture.md)
- [DL-28 — Enhanced Book Editing](DL-28-enhanced-book-editing.md)
- [DL-29 — Shelf Management](DL-29-shelf-management.md)
- DL-30 — Bulk Book Operations — wholly deferred beyond R2.
- DL-31 — Rack Management — wholly deferred beyond R2.

## DL-21 — User Experience

- [DL-10 — Application Layout and Navigation](DL-10-application-layout-and-navigation.md)
- [DL-12 — Library Search, Filtering and Sorting](DL-12-library-search-filtering-and-sorting.md)
- [DL-32 — Book Display and Statistics](DL-32-book-display-and-statistics.md)
- [DL-33 — Language and Localization](DL-33-language-and-localization.md)
- [DL-34 — Application Branding](DL-34-application-branding.md)

## DL-22 — Release and Distribution

- [DL-15 — Release Readiness and Deployment](DL-15-release-readiness-and-deployment.md)
- DL-35 — Android Distribution Readiness — wholly deferred beyond R2.
- DL-36 — Google Play Store Publication — wholly deferred beyond R2.

## Optional screenshots

Store approved or clearly labelled illustrative images under `assets/<Feature-key>/` relative to this index. Use relative image links and descriptive alt text. Caption each image as **R1 reference**, **proposed layout** or **approved layout**. Place shared images in the Feature overview and requirement-specific images beside the relevant behaviour.
