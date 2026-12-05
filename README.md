# Adina Nurbergenova — Personal Portfolio v1.0

A static scrapbook-style portfolio created for KBTU Software Engineering TSIS 1. It presents Adina's education, skills, two academic projects, personal journey and interests.

**Website** [adina-portfolio.xo.je](https://adina-portfolio.xo.je/)

## Features and technologies

- English, Russian and Kazakh, with a language preference saved in browser localStorage when available.
- Responsive layouts, eight approved WebP images, expandable project galleries, original SVG stickers and a Music Corner with Spotify links.
- Keyboard focus indicators, reduced-motion support and an accessible Back to Top control.
- HTML, CSS and vanilla JavaScript. Python 3 provides local preview tooling. InfinityFree serves the public files over HTTPS.

## Local preview

From the repository root, run `python preview.py`, then open <http://127.0.0.1:8000/>. The server stages the public files in a temporary directory and binds to loopback. Stop it with Ctrl+C. Restart after editing to stage the latest files.

Use `python preview.py --media` to preview the available allowlisted private media locally.

For local Music Corner playback, keep the three MP3s in the ignored `private-assets/audio/` directory under their supplied filenames:

| Track | Local filename |
| --- | --- |
| Бәрінен де сен сұлу | `Бәрінен де сен сұлу - Asyl Mura.mp3` |
| Куә бол | `Куэ бол - Дос-Мукасан.mp3` |
| Men Qazaq | `Men Qazaq - Yerbolat Qudaibergenov.mp3` |

Run `python preview.py --media` after adding the files. Only these MP3s are staged, and only in local media mode. The public site retains the Spotify links. Publication rights for the audio remain pending.

## Deployment

1. Extract the final `deployment.zip` into a temporary folder. It contains `index.html` plus the production `assets/` tree.
2. Upload the extracted `index.html` and `assets/` into the site's InfinityFree `htdocs/` directory, preserving relative paths.
3. Open the HTTPS site in a fresh browser session and verify the final version. The host may append an `i` query parameter during its browser check.

Only the production archive contents belong in `htdocs/`. The public package contains approved WebPs and Spotify links. Private audio, preview code, credentials and repository evidence stay outside hosting. The ZIP is a local release artifact and is ignored by Git.

See the [v1.0 release notes](docs/release-notes-v1.0.md), [test results](tests/test-results.md), [requirements traceability](tests/requirements-traceability.md), [hosting notes](docs/hosting-verification.md), and [asset permissions](docs/license-and-attribution.md).

## Final hosted Lighthouse

The December 5 v1.0 Lighthouse reports measured Performance 95 on desktop and 88 on mobile. Accessibility, Best Practices, and SEO were 100 in both. Desktop exceeded the project target of 90. See the [before-and-after comparison](tests/test-results.md#v10-lighthouse-evidence) and [assignment checklist](docs/assignment-compliance-v1.0.md).

## User testing

Two independent mobile participants reviewed the portfolio on December 5, 2026. Both rated the design 10/10 and provided positive qualitative usability feedback. See the [anonymized report and limitations](tests/user-testing.md).
