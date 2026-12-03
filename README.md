# Adina Nurbergenova — Personal Portfolio

Iteration 2 of the KBTU Software Engineering TSIS 1 portfolio uses static HTML, CSS, and JavaScript. English is the default, and the EN, RU, and KZ controls switch the page in place. The selected language is saved locally when browser storage is available.

## Local preview

From the repository root, run one of these commands:

```powershell
python preview.py
python preview.py --media
```

Open <http://127.0.0.1:8000/>. Stop the preview with Ctrl+C. Restart after editing to stage the latest files.

The first command shows the public placeholders. The second stages byte-for-byte copies of the eight allowlisted WebP files from `private-assets/` in a temporary directory, alongside the four public site files. The preview listens only on loopback and removes the staging directory on normal exit. It serves neither the repository root nor the private directory. If an image is missing, restore the prepared file or use the public preview.

## Publication and verification

The public site consists of `index.html`, `assets/css/styles.css`, `assets/js/translations.js`, and `assets/js/app.js`. Leave the temporary media and preview script out of the publication files. The private images remain pending publication approval.

See `docs/requirements.md` and `tests/test-plan.md` for the release criteria, and `tests/test-results.md` for verification status.
