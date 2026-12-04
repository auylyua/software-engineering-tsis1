"""Serve a temporary portfolio preview on loopback."""

import argparse
from functools import partial
from html.parser import HTMLParser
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

    page = destination / "index.html"
    html = page.read_text(encoding="utf-8")
    if include_media:
        copy_optional_images(ROOT / "private-assets", destination / "preview-media", PREVIEW_IMAGES)
        page.write_text(html.replace("<body>", '<body data-local-media>', 1), encoding="utf-8")
    else:
        approved = ApprovedImages()
        approved.feed(html)
        approved.close()
        copy_optional_images(ROOT / "assets" / "images", destination / "assets" / "images", approved.files)


class ApprovedImages(HTMLParser):
    def __init__(self):
        super().__init__()
        self.files = []

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "figure" and "data-public-image" in attrs and attrs.get("data-image") in PREVIEW_IMAGES:
            self.files.append(attrs["data-image"])


def copy_optional_images(source, destination, filenames):
    for filename in filenames:
        original = source / filename
        if not original.is_file():
            print(f"Optional image unavailable: {filename}", flush=True)
            continue
        destination.mkdir(parents=True, exist_ok=True)
        try:
            copyfile(original, destination / filename)
        except FileNotFoundError:
            print(f"Optional image unavailable: {filename}", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--media", action="store_true", help="Stage available authorized local images.")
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
