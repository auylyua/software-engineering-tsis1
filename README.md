# Adina Nurbergenova — Personal Portfolio

Iteration 2 of the KBTU Software Engineering TSIS 1 portfolio uses static HTML, CSS, and JavaScript. English is the default, and the EN, RU, and KZ controls switch the page in place. The selected language is saved locally when browser storage is available.

## Local preview

From the repository root, run one of these commands:

```powershell
python preview.py
python preview.py --media
```

Open <http://127.0.0.1:8000/>. Stop the preview with Ctrl+C. Restart after editing to stage the latest files.


The first command stages the public site and any approved images. The second stages available allowlisted WebP and MP3 files from `private-assets/` byte for byte in a temporary directory. Missing optional files are reported in the console and the page shows a localized fallback. The loopback server serves only the staging directory and removes it on normal exit.

For local Music Corner playback, keep the three MP3s in the ignored `private-assets/audio/` directory under their supplied filenames:

| Track | Local filename |
| --- | --- |
| Бәрінен де сен сұлу | `Бәрінен де сен сұлу - Asyl Mura.mp3` |
| Куә бол | `Куэ бол - Дос-Мукасан.mp3` |
| Men Qazaq | `Men Qazaq - Yerbolat Qudaibergenov.mp3` |

Run `python preview.py --media` after adding the files. Only these MP3s are staged, and only in local media mode. The public site retains the Spotify links. Publication rights for the audio remain pending.

## Publication and verification

Publish `index.html`, `assets/css/styles.css`, `assets/js/translations.js`, `assets/js/app.js`, `assets/decor/stickers.svg`, and any individually approved image files. After recording permission, put the approved WebP in `assets/images/` using the figure's `data-image` filename and add `data-public-image` to that figure in `index.html`. Keep the same directory structure on the static host. Figures without the opt-in retain their approval-pending placeholders.

Keep the local preview files outside the publication package. See the [license and attribution record](docs/license-and-attribution.md), [requirements traceability matrix](tests/requirements-traceability.md), and [test results](tests/test-results.md).
