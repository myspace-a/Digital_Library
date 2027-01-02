# DL-27 — Online Book Search and Capture

See the [R2 book and shelf model](../../architecture/R2-BOOK-AND-SHELF-MODEL.md) for D4–D5 lookup defaults, D6.5 cover precedence and D8 privacy.

<a id="p04"></a>
## P04 provider decision

On 2 January 2027 the owner approved a conditional strategy for [DL-240](https://myspace-a.atlassian.net/browse/DL-240). The [M0 benchmark](../../testing/r2/M0.md#p04) supports Google Books for interactive search and Open Library as a separate fallback the user can request. Only free routes without payment details qualify. No integration has been released.

**P14 · RQ-081–088 and RQ-092–098.** Send only the requested ISBN or title. Keep Google branding and a prominent book link with each Google result. Keep the two providers' results separate. Show the edition identifiers and conflicts before selection. Require an editable review and preserve the model defaults. A title hit, scan or matching ISBN alone cannot justify an automatic assignment. Keep manual entry and offline saving available.

Treat provider results as temporary until there is a documented basis for retaining each field. Resolve permanent capture, private sync, backup and Excel export separately from remote cover display, URL retention, thumbnail caching and batch lookup. A Save click does not establish reuse rights. Follow [RQ-029](DL-13-excel-import-and-export.md#rq-029) for imports. These remain delivery dependencies.

The preferred design keeps a Books-only key in a Cloudflare Worker secret, with separate Test and Production configurations. Limit destinations, inputs and request rates, authenticate the owner and omit search terms and credentials from logs. Origin checks alone cannot protect the quota. Validate no-card eligibility, authentication, browser access and Android PWA behaviour before adoption. Google sign-in for online lookup is an option to evaluate. Local operations remain independent of sign-in. No anonymous proxy or paid service is approved.

**P18 · RQ-089–090.** Check the selected edition before suggesting a missing publisher. Flag conflicting imprints. Check reliable series names and volume numbers independently. Never infer them from an imprint or title suffix. Leave uncertain fields editable and optional.

## Requirements

Scenario B adds [RQ-089](#rq-089), [RQ-090](#rq-090). The remaining requirements belong to the Scenario A foundation.

<a id="rq-081"></a>
### RQ-081 — Search external book sources by title

[Jira DL-118](https://myspace-a.atlassian.net/browse/DL-118)

Let users search external book sources by title.

<a id="rq-082"></a>
### RQ-082 — Search external book sources by ISBN

[Jira DL-119](https://myspace-a.atlassian.net/browse/DL-119)

Look up a book by ISBN and handle invalid input or a search with no matches.

<a id="rq-083"></a>
### RQ-083 — Capture ISBNs using the device camera

[Jira DL-120](https://myspace-a.atlassian.net/browse/DL-120)

Allow ISBN capture with the device camera and keep manual entry available when camera access fails.

<a id="rq-084"></a>
### RQ-084 — Present matching search results with information supporting book selection

[Jira DL-121](https://myspace-a.atlassian.net/browse/DL-121)

Show enough information about matching books for the user to distinguish editions and select a result.

<a id="rq-085"></a>
### RQ-085 — Populate available book metadata from the selected result

[Jira DL-122](https://myspace-a.atlassian.net/browse/DL-122)

Fill available details without inventing missing values. Apply the model’s language and format defaults and overrides. Never infer genres from arbitrary provider subjects.

<a id="rq-086"></a>
### RQ-086 — Allow manual review and editing of retrieved metadata before saving

[Jira DL-123](https://myspace-a.atlassian.net/browse/DL-123)

Let the user check and correct retrieved details before saving the book.

Start [title search](#rq-081), [ISBN lookup](#rq-082) or [scanning](#rq-083) only on request. Let users [compare matches](#rq-084) and review [conflicts](#rq-093) before [applying values](#rq-085). Preserve manual changes unless the user chooses replacement. Keep [automatic cover retrieval](#rq-087) separate. [Publisher](#rq-089) and [series and volume retrieval](#rq-090) remain in B.

**Check** a delayed response after each of a new query, changed title, changed ISBN and draft closure. Ignore obsolete results, including after opening another draft. Change the author during a valid lookup and check that applying other fields leaves that edit intact.

<a id="rq-087"></a>
### RQ-087 — Retrieve available book cover images

[Jira DL-124](https://myspace-a.atlassian.net/browse/DL-124)

Preserve supplied cover URLs. When creating a book without a cover, automatically attempt retrieval through the shared lookup service if an ISBN is available and the provider, connectivity and permissions allow it. If retrieval is unavailable or fails, keep the book and show the [placeholder](#rq-088). For Excel imports follow [RQ-029](DL-13-excel-import-and-export.md#rq-029). Never trigger a new cover lookup during replacement, ordinary editing, restore or sync.

<a id="rq-088"></a>
### RQ-088 — Display a placeholder when no cover is available

[Jira DL-125](https://myspace-a.atlassian.net/browse/DL-125)

Show a placeholder when no cover image is available.

<a id="rq-089"></a>
### RQ-089 — Retrieve publisher information when available

[Jira DL-126](https://myspace-a.atlassian.net/browse/DL-126)

Retrieve publisher details when the source provides reliable information.

<a id="rq-090"></a>
### RQ-090 — Retrieve series and volume information when available

[Jira DL-127](https://myspace-a.atlassian.net/browse/DL-127)

Retrieve series and volume details when reliable values are available.

<a id="rq-092"></a>
### RQ-092 — Support suitable external metadata providers and fallback mechanisms

[Jira DL-129](https://myspace-a.atlassian.net/browse/DL-129)

Support suitable external sources and fallback lookup when the primary source cannot supply book data.

<a id="rq-093"></a>
### RQ-093 — Handle missing inconsistent or conflicting external metadata

[Jira DL-130](https://myspace-a.atlassian.net/browse/DL-130)

Make missing or conflicting details apparent so the user can review uncertain information.

<a id="rq-094"></a>
### RQ-094 — Protect API credentials and prevent unauthorized use

[Jira DL-131](https://myspace-a.atlassian.net/browse/DL-131)

Protect lookup credentials from disclosure and unauthorised use. Keep usable secrets out of public code.

<a id="rq-095"></a>
### RQ-095 — Respect provider quotas usage conditions and service limitations

[Jira DL-132](https://myspace-a.atlassian.net/browse/DL-132)

Keep requests within the provider's quotas, terms of use and service limits.

<a id="rq-096"></a>
### RQ-096 — Handle external service failures timeouts and unavailable providers

[Jira DL-133](https://myspace-a.atlassian.net/browse/DL-133)

Handle timeouts, failures and unavailable services while keeping manual book creation available.

Explain waits and failures in the selected language. While waiting, after a timeout, with the camera denied or [without connectivity](DL-24-offline-operation-and-pwa.md#rq-013), keep entries editable and allow [offline saving](DL-24-offline-operation-and-pwa.md#rq-012). Check that a missing or uncached cover uses a [placeholder](#rq-088) when unavailable. Preserve valid cached images. Apply [credential](#rq-094), [quota](#rq-095) and [privacy](#rq-097) limits. Simulations approve no provider or integration.

<a id="rq-097"></a>
### RQ-097 — Preserve user privacy when communicating with external providers

[Jira DL-134](https://myspace-a.atlassian.net/browse/DL-134)

Send only information needed for lookup and protect the user's private library data.

<a id="rq-098"></a>
### RQ-098 — Provide reusable book-data retrieval capabilities for other Features

[Jira DL-135](https://myspace-a.atlassian.net/browse/DL-135)

Make book and cover retrieval reusable across Features. For Excel imports follow [RQ-029](DL-13-excel-import-and-export.md#rq-029) for new books missing a cover URL.
