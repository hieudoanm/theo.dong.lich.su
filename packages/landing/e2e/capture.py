#!/usr/bin/env python3
"""Capture screenshots of the landing for light/dark themes.

Serves the static export in ``out/`` and captures every route that exists,
numbered per theme under ``e2e/screenshots/{light,dark}/``. Routes that
have not been implemented yet are skipped with a warning, so this script
keeps working while pages land incrementally.

Prereqs:
    pnpm build                     # produces out/
    playwright install chromium    # one-time browser download

Usage:
    python3 e2e/capture.py                 # all themes, all routes
    python3 e2e/capture.py --themes light  # subset
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import socketserver
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

PACKAGE_ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = PACKAGE_ROOT / "out"
DATA_JSON = PACKAGE_ROOT / "src" / "data" / "vietnam-events.json"
SCREENSHOTS_DIR = PACKAGE_ROOT / "e2e" / "screenshots"

VIEWPORT = {"width": 1440, "height": 900}
DEVICE_SCALE = 2
SETTLE_MS = 400

# (route, screenshot name) — dynamic routes are derived from the data file.
STATIC_ROUTES = [
    ("/", "home"),
    ("/eras/", "eras-index"),
    ("/events/", "events-index"),
    ("/play/", "play-setup"),
]


def http_server(directory: Path) -> tuple[socketserver.TCPServer, int]:
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(directory))
    server = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, port


def collect_routes() -> list[tuple[str, str]]:
    routes = list(STATIC_ROUTES)
    if DATA_JSON.exists():
        data = json.loads(DATA_JSON.read_text(encoding="utf-8"))
        eras = data.get("eras", [])
        events = data.get("events", [])
        if eras:
            routes.append((f"/eras/{eras[0]['slug']}/", "era-detail"))
        if events:
            routes.append((f"/events/{events[0]['slug']}/", "event-detail"))
    return routes


def quiet_log_message(self, *args):  # noqa: ANN001, ANN002, ANN003
    pass


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--themes", nargs="+", default=["light", "dark"], choices=["light", "dark"])
    args = parser.parse_args()

    if not OUT_DIR.exists():
        print("error: out/ not found — run `pnpm build` first", file=sys.stderr)
        return 1

    http.server.SimpleHTTPRequestHandler.log_message = quiet_log_message
    server, port = http_server(OUT_DIR)
    base = f"http://127.0.0.1:{port}"
    routes = collect_routes()

    captured = 0
    skipped: list[str] = []
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch()
            for theme in args.themes:
                out_dir = SCREENSHOTS_DIR / theme
                out_dir.mkdir(parents=True, exist_ok=True)
                context = browser.new_context(
                    viewport=VIEWPORT,
                    device_scale_factor=DEVICE_SCALE,
                    color_scheme=theme,
                )
                page = context.new_page()
                for index, (route, name) in enumerate(routes, start=1):
                    response = page.goto(base + route, wait_until="networkidle")
                    if response is None or response.status == 404:
                        skipped.append(f"{theme}{route}")
                        continue
                    if "Directory listing for" in page.content():
                        skipped.append(f"{theme}{route}")
                        continue
                    page.wait_for_timeout(SETTLE_MS)
                    page.screenshot(path=str(out_dir / f"{index:02d}-{name}.png"))
                    captured += 1
                    print(f"[{theme}] {index:02d}-{name}.png  <-  {route}")
                context.close()
            browser.close()
    finally:
        server.shutdown()

    if skipped:
        print(f"\nskipped {len(skipped)} route(s) with no page yet:")
        for route in skipped:
            print(f"  {route}")
    print(f"\ncaptured {captured} screenshot(s) -> {SCREENSHOTS_DIR}/")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
