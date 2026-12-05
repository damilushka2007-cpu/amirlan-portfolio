"""Check evidence isolation and the reviewed contact mapping without browser dependencies."""

from hashlib import sha256
from html.parser import HTMLParser
import os
from pathlib import Path
import shutil
import subprocess
from tempfile import gettempdir
from uuid import uuid4


ROOT = Path(__file__).resolve().parents[3]
BASELINE = "c9cb4ce"
RUNNER = "docs/testing-evidence/run-browser.cjs"
EVIDENCE = ROOT / "docs/testing-evidence"
LAUNCH_MARKER = "T7 controlled browser launch failure"


def baseline(path):
    return subprocess.check_output(["git", "show", f"{BASELINE}:{path}"], cwd=ROOT)


def manifest():
    files = sorted(
        item for item in EVIDENCE.rglob("*")
        if item.is_file()
        and "t7" not in item.relative_to(EVIDENCE).parts
        and item.suffix not in {".cjs", ".py"}
    )
    listing = "\n".join(
        f"{item.relative_to(EVIDENCE).as_posix()} {sha256(item.read_bytes()).hexdigest()}"
        for item in files
    )
    return len(files), sha256(listing.encode("utf-8")).hexdigest()


def invoke(runner, module, output=None):
    env = {**os.environ, "T6_PLAYWRIGHT": str(module), "T6_SITE_DIR": str(ROOT / "site")}
    env.pop("T6_EVIDENCE_DIR", None)
    if output is not None:
        env["T6_EVIDENCE_DIR"] = str(output)
    return subprocess.run(
        ["node", str(runner)], cwd=ROOT, env=env,
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8",
        errors="replace", timeout=20,
    )


def check_runner(temp):
    old_runner = temp / "before.cjs"
    old_runner.write_bytes(baseline(RUNNER))
    stub = temp / "controlled-launch.cjs"
    stub.write_text(f'exports.chromium = {{ launch: async () => {{ throw new Error("{LAUNCH_MARKER}"); }} }};\n',
                    encoding="utf-8")
    historical = temp / "browser-results.json"
    historical.write_bytes(b'{"historical":true}\n')
    result = invoke(old_runner, stub)
    assert result.returncode != 0 and LAUNCH_MARKER in result.stdout, result.stdout
    assert LAUNCH_MARKER.encode() in historical.read_bytes()
    print("BEFORE: missing output setting reached browser launch and overwrote the seeded report beside the runner.")

    runner = ROOT / RUNNER
    result = invoke(runner, temp / "nonexistent-module.cjs")
    assert result.returncode != 0 and "Set T6_EVIDENCE_DIR" in result.stdout, result.stdout
    print("AFTER PASS: missing output setting refused before loading Playwright.")

    empty = temp / "existing-empty"
    empty.mkdir()
    result = invoke(runner, temp / "nonexistent-module.cjs", empty)
    assert result.returncode != 0 and "Evidence output already exists" in result.stdout, result.stdout
    assert not list(empty.iterdir())
    print("AFTER PASS: an existing empty directory was refused without writes.")

    fresh = temp / "fresh-output"
    result = invoke(runner, stub, fresh)
    assert result.returncode != 0 and LAUNCH_MARKER in result.stdout, result.stdout
    report = fresh / "browser-results.json"
    saved = report.read_bytes()
    assert LAUNCH_MARKER.encode() in saved and (fresh / "screenshots").is_dir()
    print("AFTER PASS: a new directory received its own report for the controlled launch failure.")

    result = invoke(runner, temp / "nonexistent-module.cjs", fresh)
    assert result.returncode != 0 and "Evidence output already exists" in result.stdout, result.stdout
    assert report.read_bytes() == saved
    print("AFTER PASS: rerun to the same directory was refused and its report was byte-identical.")


class ContactLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_contact = False
        self.links = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "section":
            self.in_contact = attributes.get("id") == "contact"
        elif self.in_contact and tag == "a":
            self.links.append(attributes)

    def handle_endtag(self, tag):
        if tag == "section":
            self.in_contact = False


def check_contacts():
    documents = {
        "docs/design.md": "approved username-only Telegram link",
        "docs/design/sitemap.mmd": 'Contact --> Telegram["Telegram username messaging"]',
        "docs/design/component.mmd": "LocalizedPages ..> TelegramMessaging : user-activated username-only HTTPS link",
    }
    for path, expected in documents.items():
        assert b"Telegram" not in baseline(path), path
        assert expected in (ROOT / path).read_text(encoding="utf-8"), path
    print("BEFORE: the design, sitemap, and component diagram did not mention Telegram.")

    expected_destinations = {
        "https://www.linkedin.com/in/akhmetzhan-amirlan-20152a452",
        "https://github.com/damilushka2007-cpu",
        "https://t.me/Damilushka2007",
    }
    for path in ("site/index.html", "site/ru/index.html", "site/en/index.html"):
        source = (ROOT / path).read_text(encoding="utf-8")
        parser = ContactLinks()
        parser.feed(source)
        external = [a for a in parser.links if not a["href"].startswith("#")]
        assert len(external) == 3 and {a["href"] for a in external} == expected_destinations, path
        assert all("noreferrer" in a.get("rel", "").split() for a in external), path
        assert not any(marker in source.lower() for marker in ("wa.me/", "tel:", "whatsapp.com/")), path
    print("AFTER PASS: design and both diagram sources include Telegram. All three locale Contact sections match the approved HTTPS destinations and exclude phone-bearing contact URLs.")


if __name__ == "__main__":
    original = manifest()
    print(f"Historical evidence before: {original[0]} files, manifest SHA-256 {original[1]}")
    directory = Path(gettempdir()) / f"portfolio-t7-regression-{uuid4()}"
    directory.mkdir()
    try:
        check_runner(directory)
    finally:
        shutil.rmtree(directory)
    check_contacts()
    current = manifest()
    assert current == original
    assert subprocess.run(["git", "diff", "--quiet", BASELINE, "--", "site", "snapshots"], cwd=ROOT).returncode == 0
    print(f"Historical evidence after:  {current[0]} files, manifest SHA-256 {current[1]}")
    print("AFTER PASS: historical evidence hashes, public source, and snapshots stayed unchanged.")
