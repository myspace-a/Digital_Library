# Digital Library

## Project Overview

Digital Library is a smartphone-first progressive web app (PWA) for managing a personal book collection. In R1, you can catalogue books, organise them on shelves, search by title or author, and import or export Excel files. Once the app has cached its files, you can browse and edit your library offline. Manual Google Drive synchronisation requires a connection.

## Current Project Status

**R1 is live in Production** on `main`. **R2 is under development** on `release-2`. The branch starts from the R1 application. Inherited features still need verification against R2 requirements.

## Release 2 Objectives

R2 aims to make it easier to organise and find books, improve the smartphone interface and protect library data. Planned changes include more durable offline storage, safer Excel import and export, user-controlled synchronisation, and full backups with a recovery process. Security and reliability goals include protecting cloud access and preventing interrupted imports from leaving a partial library.

## R2 Development and Release Strategy

Under [DL-37 Decision 4](https://myspace-a.atlassian.net/browse/DL-37), development and validation proceed progressively in Cloudflare Pages Test. R1 stays in Production throughout.

1. **Scenario A (144 requirements)** establishes the foundation for development and validation. There is no intermediate production release.
2. **Scenario B (155 requirements)** adds 11 requirements to Scenario A. This is the approved scope for a single R2 production release, subject to successful final acceptance testing and separate, explicit project-owner authorisation.

After R2, the project owner may consider Scenario C enhancements individually. No future release is committed.

## Environments

| Environment | Access | Purpose |
| --- | --- | --- |
| Development | Codex Cloud and Codex CLI | Work on the code and documentation |
| Test | [Cloudflare Pages](https://digital-library-d19.pages.dev/) | Validate changes on `release-2` |
| Production | [GitHub Pages](https://myspace-a.github.io/Digital_Library/) | Use the live R1 library |

**Use isolated test data only in Test and previews.** Confirm cloud isolation before testing synchronisation or backup. Tests must never affect production libraries, sync files or backups.

## Technology and Architecture

- **Current implementation.** Static HTML, CSS and JavaScript use browser `localStorage` for books and shelves. A web app manifest and service worker support installation and offline use. SheetJS handles Excel files, and Google Drive provides manual sync.
- **Approved R2 design.** [DL-3](https://myspace-a.atlassian.net/browse/DL-3) specifies IndexedDB as the local working database and a provider-independent cloud file for sync and recovery. Users initiate sync, compare differing copies and choose which to keep or cancel. Historical backups remain separate. R1 migration uses a validated Excel preview and an all-or-nothing import.
- **R2 provider decision.** [P03](docs/testing/r2/M0.md) selected Dropbox Basic for development and Test as the preferred backup and manual sync provider. Production eligibility, secure reconnection, [sync safeguards (DL-14)](https://myspace-a.atlassian.net/browse/DL-14) and full cross-device recovery remain open.

## Getting Started

Open [R1 in your browser](https://myspace-a.github.io/Digital_Library/) while online so the app can cache its files.

For a local check, run this from the repository root with Python 3 installed. The static app needs no build step.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local app](http://127.0.0.1:8000/) and use sample data. Leave production Drive accounts disconnected. Press Ctrl+C to stop the server.

## Project Documentation

- [R2 Package Guide](docs/project-management/R2-PACKAGE-GUIDE.md) — prerequisites, suggested chats and first review points for P01–P23
- [Project workflow](docs/PROJECT_WORKFLOW.md) · [Jira issue usage rules](docs/JIRA_ISSUE_USAGE.md) · [Agent instructions](AGENTS.md)
- [Architecture records](docs/architecture/) · [R1-to-R2 data migration](docs/architecture/Data%20Migration%20strategy.md) · [Backup and recovery](docs/architecture/Back%20up%20strategy.md)
- [Historical R1 requirements](docs/reference/r1/R1_REQUIREMENTS.md) · [Learnings and retrospective](docs/DIGITAL_LIBRARY_LEARNINGS_AND_RETROSPECTIVE.md)
- [Digital Library in Jira](https://myspace-a.atlassian.net/browse/DL) · [DL-37 requirements baseline and scope](https://myspace-a.atlassian.net/browse/DL-37)

The [R2 Requirements Index](docs/requirements/r2/README.md) links to the initial specifications by Epic and Feature. The owner approved the development roadmap in [DL-37 Decisions 1–6](docs/project-management/DL-37-R2-DECISIONS.md).
