# Adina Nurbergenova — Personal Portfolio

v0.1 is the English-first prototype for KBTU Software Engineering TSIS 1. It uses static HTML, CSS and JavaScript. See `INITIAL_PROMPT.md` and `docs/` for the project baseline.

## Local preview

From the repository root in PowerShell, stage the four public files in a temporary directory and serve that directory on loopback. Stop the server with Ctrl+C.

```powershell
$previewDir = Join-Path ([IO.Path]::GetTempPath()) ('adina-portfolio-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path "$previewDir/assets/css", "$previewDir/assets/js" -Force | Out-Null
Copy-Item -LiteralPath index.html -Destination $previewDir
Copy-Item -LiteralPath assets/css/styles.css -Destination "$previewDir/assets/css"
Copy-Item -LiteralPath assets/js/translations.js, assets/js/app.js -Destination "$previewDir/assets/js"
python -m http.server 8000 --bind 127.0.0.1 --directory "$previewDir"
```

Open <http://127.0.0.1:8000/>. Stage the files again after editing to see the latest version.

## Prototype scope

English is available. The visible RU and KZ controls are disabled pending the full translation pass. Portrait and screenshot slots are labeled pending approval. The project cards describe academic evidence and the Reading Progress Tracker card links to its supplied repository.

The deployable files are `index.html`, `assets/css/styles.css`, `assets/js/translations.js` and `assets/js/app.js`. The planned host is InfinityFree. Teacher checkpoints, media approvals, and release verification are pending. See `tests/test-plan.md` for the full acceptance suite.
