"""Serve a temporary portfolio preview on loopback."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import copyfile
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parent
PUBLIC_FILES = (
    "index.html",
    "assets/css/styles.css",
    "assets/js/translations.js",
    "assets/js/app.js",
)
PREVIEW_IMAGES = (
    "portrait-main.webp",
    "portrait-about.webp",
    "reading-home.webp",
    "reading-catalog.webp",
    "reading-detail.webp",
    "university-blocking.webp",
    "university-roles.webp",
    "university-teacher.webp",
)


def stage_preview(destination, include_media):
    for filename in PUBLIC_FILES:
        target = destination / filename
        target.parent.mkdir(parents=True, exist_ok=True)
        copyfile(ROOT / filename, target)

    if include_media:
        media_directory = destination / "preview-media"
        media_directory.mkdir()
        for filename in PREVIEW_IMAGES:
            copyfile(ROOT / "private-assets" / filename, media_directory / filename)
        page = destination / "index.html"
        html = page.read_text(encoding="utf-8")
        page.write_text(html.replace("<body>", '<body data-local-media>', 1), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--media", action="store_true", help="Stage the eight authorized local images.")
    args = parser.parse_args()
    try:
        with TemporaryDirectory(prefix="adina-portfolio-") as directory:
            stage_preview(Path(directory), args.media)
            handler = partial(SimpleHTTPRequestHandler, directory=directory)
            with ThreadingHTTPServer(("127.0.0.1", 8000), handler) as server:
                print("Portfolio preview: http://127.0.0.1:8000/ (Ctrl+C to stop)", flush=True)
                server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
