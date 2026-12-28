# Digital Library R2 · P02 approved interactive reference

[Download or inspect P02-B8.html](P02-B8.html) · [DL-237](https://myspace-a.atlassian.net/browse/DL-237) · [Shared mobile patterns](../../requirements/r2/DL-10-application-layout-and-navigation.md) · [Feature specifications](../../requirements/r2/README.md)

The project owner approved B8 on 28 December 2026 as the consolidated visual and interaction reference for P02. B8 combines the earlier catalogue and book entry prototypes. The versioned copy in this folder is the permanent GitHub reference. The linked Feature specifications define the required behaviour and release boundaries.

## Open a local copy

1. Open the HTML link in GitHub and download the raw file. Keep its .html extension.
2. Open the downloaded file locally in a browser with JavaScript enabled. Use only fictional input. Reloading or selecting another test case resets demonstration data.
3. Choose Studio, then Aggiungi libro. Enter La città di carta by Marta Galli, omit ISBN and save. Expect Studio to go from two to three books and the library from three to four.
4. Use the menu to change the interface language. Open Casi di prova · B8 / Test cases · B8 to try the 1,000-book catalogue, missing fields, first shelf, cancellation, delayed lookup, repeated submission and failure recovery.

## Limits and preservation

The prototype uses fictional, temporary data. Online lookup, camera scans and storage failures are simulations. Book editing and deletion are disabled. The demo controls, synthetic data and example totals do not define production behaviour. RQ-168 remains open on how filters affect statistics. This file is design evidence only. Keep it separate from application navigation, builds, caches and deployment. Use a downloaded copy for review.

Preserve B8 byte for byte, including font licences. Store later approved revisions under new filenames and retain this baseline. From the repository root, compare the result of `sha256sum docs/prototypes/r2/P02-B8.html` with the approved SHA-256 below.

```text
6804db16814ccdbfe2fbc2cbbdbff8c1885a02d089a7ab520dea96a08f9c0c0d
```
