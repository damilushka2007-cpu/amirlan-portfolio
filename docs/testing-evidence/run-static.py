from contextlib import contextmanager
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
import shutil
import struct
import subprocess
from threading import Thread
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen
from zipfile import ZipFile
from uuid import uuid4

from lxml import html


ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "site"
EVIDENCE = Path(__file__).resolve().parent
RELEASE_ORIGIN = "https://amirlan-portfolio.free.nf"
LOCALES = {"kk": "/", "ru": "/ru/", "en": "/en/"}
WEB_FILES = {
    "index.html", "ru/index.html", "en/index.html", "favicon.ico",
    "assets/css/site.css", "assets/js/locale.js",
    "assets/img/portrait-360.webp", "assets/img/portrait-720.webp",
}
CONTACT_URLS = {
    "https://www.linkedin.com/in/akhmetzhan-amirlan-20152a452",
    "https://github.com/damilushka2007-cpu",
    "https://t.me/Damilushka2007",
}


def require(condition, label):
    if not condition:
        raise AssertionError(label)


def content_keys():
    result = {}
    for line in (ROOT / "docs/content-inventory.md").read_text(encoding="utf-8").splitlines():
        if re.match(r"^\| CI-\d\d \|", line):
            key, _, *value = [cell.strip() for cell in line.strip("|").split("|")]
            require(len(value) == 3, key)
            result[int(key[3:])] = dict(zip(LOCALES, value))
    require(set(result) == set(range(1, 65)), "CI-01 through CI-64")
    return result


def text(element):
    return " ".join(element.text_content().split())


def by_class(name):
    return "contains(concat(' ', normalize-space(@class), ' '), ' " + name + " ')"


def form_fields(document, code):
    selectors = "//form | //input | //textarea | //select"
    require(document.xpath(selectors) == [], code + " unexpected form controls")
    print(f"{code}: zero forms or visitor input controls.")


def audit_locale(code, location, content):
    source = SITE / (location.strip("/") + "/index.html").lstrip("/")
    raw = source.read_bytes().decode("utf-8", errors="strict")
    require("\ufffd" not in raw, code + " contains replacement character")
    document = html.document_fromstring(raw)
    all_ids = document.xpath("//@id")
    require(len(all_ids) == len(set(all_ids)), code + " duplicate HTML ID")
    require(len(document.xpath("//h1")) == 1, code + " heading count")
    for reference in document.xpath("//@aria-labelledby"):
        require(set(reference.split()) <= set(all_ids), code + " missing ARIA label target")

    def exact(key, expression):
        actual = document.xpath(expression)
        require(len(actual) == 1, f"{code} CI-{key:02d} selector count {len(actual)}")
        value = text(actual[0]) if hasattr(actual[0], "text_content") else actual[0]
        expected = content[key][code].strip("`")
        require(value == expected, f"{code} CI-{key:02d}: expected {expected!r}, observed {value!r}")

    nav = f"//nav[{by_class('primary-nav')}]"
    locale_nav = f"//nav[{by_class('locale-nav')}]"
    fragments = ["home", "about", "education", "projects", "future", "contact"]
    for index, fragment in enumerate(fragments, 1):
        exact(index, f"{nav}//a[@href='#{fragment}']")
        require(fragment in all_ids, code + " missing section " + fragment)
    exact(7, nav + "/@aria-label")
    exact(8, locale_nav + "/@aria-label")
    selector_names = " / ".join(text(item) for item in document.xpath(locale_nav + "//a"))
    require(selector_names == content[9][code], code + " locale labels")
    require(document.xpath(locale_nav + "//a[@aria-current='page']/@lang") == [code], code + " active language")

    mapped = {
        10: f"//a[{by_class('skip-link')}]",
        11: f"//*[@id='home']//a[{by_class('button--primary')}]",
        12: "//*[@id='privacy']/h2",
        13: "//*[@id='home']//img/@alt",
        14: "//h1",
        15: "//*[@id='home']//p",
        18: "//*[@id='hobbies']/h3",
        19: "//*[@id='hobbies']/p",
        20: "//*[@id='achievements']/h3",
        23: "//*[@id='projects']/p",
        34: "//*[@id='future']/p",
        35: "//*[@id='contact']/p",
        36: "//*[@id='contact']//a[contains(@href,'github.com')]",
        37: "//*[@id='contact']//a[contains(@href,'linkedin.com')]",
        38: "//*[@id='privacy']/p",
        39: "/html/@lang",
        40: "//title",
        41: "//meta[@name='description']/@content",
        43: "//meta/@charset",
        44: "//*[@id='activities']/h3",
        45: "//*[@id='activities']//li[1]",
        46: "//*[@id='activities']//li[2]",
        47: f"//ol[{by_class('timeline')}]/li[2]/p",
        48: "//*[@id='subjects']/h3",
        49: "//*[@id='subjects']/p",
        53: "//*[@id='skills']/h3",
        57: f"//li[{by_class('award')}][1]/strong",
        58: f"//li[{by_class('award')}][1]/span",
        59: f"//li[{by_class('award')}][2]/strong",
        60: f"//li[{by_class('award')}][2]/span",
        61: f"//ol[{by_class('timeline')}]/li[1]/h3",
        62: f"//ol[{by_class('timeline')}]/li[1]/p",
        63: f"//ol[{by_class('timeline')}]/li[2]/h3",
        64: "//*[@id='contact']//a[@href='https://t.me/Damilushka2007']",
    }
    for key, expression in mapped.items():
        if key == 43:
            require(document.xpath(expression)[0].casefold() == content[key][code].casefold(), code + " charset")
        else:
            exact(key, expression)
    for i in range(1, 4):
        exact(49 + i, f"//*[@id='subjects']//li[{i}]")
        exact(53 + i, f"//*[@id='skills']//li[{i}]")

    projects = document.xpath(f"//article[{by_class('project-card')}]")
    require(len(projects) == 5, code + " project count")
    for number in range(1, 6):
        exact(22 + number * 2, f"(//article[{by_class('project-card')}])[{number}]//h3")
        exact(23 + number * 2, f"(//article[{by_class('project-card')}])[{number}]//p")
    require(all(not project.xpath(".//a") for project in projects), code + " unexpected project action")

    test_origin = "https://example.invalid"
    base = test_origin + LOCALES[code]
    for prefix in ("", "/preview"):
        page_url = test_origin + prefix + LOCALES[code]
        links = document.xpath(locale_nav + "//a[@data-locale]")
        routes = {link.get("data-locale"): urljoin(page_url, link.get("href")) for link in links}
        expected = {locale: test_origin + prefix + route for locale, route in LOCALES.items()}
        expected["kk"] += "?lang=kk"
        require(len(links) == 3 and routes == expected, code + " locale switch destinations")
    for name in ("award-list", "timeline", "skill-list"):
        require(len(document.xpath(f"//*[self::ul or self::ol][{by_class(name)}][@role='list']")) == 1,
                code + " list semantics for " + name)
    canonical = document.xpath("//link[@rel='canonical']/@href")
    canonical_path = content[42][code].strip("`")
    require(canonical_path == LOCALES[code] and canonical == [RELEASE_ORIGIN + canonical_path],
            code + " release self-canonical URL")
    alternate_links = document.xpath("//link[@rel='alternate']")
    alternate = {item.get("hreflang"): item.get("href") for item in alternate_links}
    expected_alternate = {key: RELEASE_ORIGIN + route for key, route in {**LOCALES, "x-default": "/"}.items()}
    require(len(alternate_links) == 4 and alternate == expected_alternate, code + " release reciprocal alternate URLs")
    require(set(document.xpath("//a[starts-with(@href,'https://')]/@href")) == CONTACT_URLS, code + " external destinations")
    for link in document.xpath("//a/@href"):
        if link.startswith("#"):
            require(link[1:] in all_ids, code + " bad fragment " + link)
        require(not link.startswith("tel:"), code + " phone link found")
    assets = document.xpath("//script/@src | //img/@src | //link[@rel='stylesheet' or @rel='icon']/@href")
    for matcher in document.xpath("//img/@srcset"):
        assets.extend(candidate.strip().split()[0] for candidate in matcher.split(","))
    for asset in assets:
        asset_url = urlsplit(asset)
        require(not (asset_url.scheme or asset_url.netloc or asset.startswith("/")), code + " asset path must be relative")
        require((SITE / urlsplit(urljoin(base, asset)).path.lstrip("/")).is_file(), code + " asset missing: " + asset)
    require("http://" not in raw, code + " insecure embedded URL")
    form_fields(document, code)
    print(f"{code}: 60 direct inventory keys and 4 split equivalents (CI-16/17/21/22); "
          f"5 projects, {len(assets)} relative asset references, valid IDs, exact contact links, UTF-8, "
          "a release self-canonical and 4 reciprocal HTTPS alternates.")


def scan_bytes(name, data, counts):
    patterns = {
        "private-key marker": rb"-----BEGIN (?:OPENSSH |RSA |EC |DSA |ENCRYPTED )?PRIVATE KEY-----",
        "GitHub token": rb"(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{60,})",
        "AWS access key": rb"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b",
        "token literal": rb"(?i)(?:api[_-]?key|password|access[_-]?token)\s*[:=]\s*[\"'][^\s\"']{12,}[\"']",
        "known JWT token shape": rb"eyJ[a-zA-Z0-9_-]{10,}\.eyJ[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{12,}",
    }
    for rule, pattern in patterns.items():
        if re.search(pattern, data):
            counts.append((name, rule))


def audit_secrets(snapshot):
    hits = []
    inspected = 0
    candidates = [ROOT / "README.md", ROOT / "AGENTS.md"]
    candidates.extend(item for item in (ROOT / "docs").rglob("*") if item.is_file() and EVIDENCE not in item.parents)
    candidates.extend(SITE.rglob("*"))
    for file in candidates:
        if file.is_file() and file.suffix.lower() in {".html", ".css", ".js", ".md", ".svg", ".mmd", ".txt", ".json"}:
            scan_bytes(file.relative_to(ROOT).as_posix(), file.read_bytes(), hits)
            inspected += 1
    with ZipFile(snapshot) as archive:
        require(archive.testzip() is None, "snapshot archive integrity")
        for item in archive.infolist():
            if Path(item.filename).suffix.lower() in {".html", ".css", ".js", ".md", ".svg", ".mmd", ".txt", ".json"}:
                scan_bytes("snapshot:" + item.filename, archive.read(item.filename), hits)
                inspected += 1
    print(f"Secret signatures: {inspected} current and archived text entries; {len(hits)} candidate matches.")
    for name, rule in hits:
        print(f"Candidate file {name}; rule {rule}; value withheld.")
    print(f"Public root file allowlist: {len(WEB_FILES)} files.")


def audit_webp():
    for width in (360, 720):
        file = SITE / f"assets/img/portrait-{width}.webp"
        raw = file.read_bytes()
        require(raw[:4] == b"RIFF" and raw[8:12] == b"WEBP", "invalid RIFF header")
        offset = 12
        chunks = []
        while offset + 8 <= len(raw):
            kind, length = struct.unpack_from("<4sI", raw, offset)
            chunks.append(kind.decode("ascii"))
            offset += 8 + length + length % 2
        require(offset == len(raw), "unexpected bytes outside WebP chunks")
        require(set(chunks) <= {"VP8 ", "VP8L", "VP8X"}, "portrait contains non-image chunks")
        print(f"{file.name}: {len(raw)} bytes; RIFF chunks {chunks}; no EXIF, XMP or ICC chunks.")


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


@contextmanager
def serve(directory):
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(directory))) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}"
        finally:
            server.shutdown()
            thread.join()


@contextmanager
def restoration_directory():
    directory = (EVIDENCE / ("amirlan-t6-restore-" + uuid4().hex)).resolve()
    require(directory.parent == EVIDENCE, "unexpected restore location")
    directory.mkdir()
    try:
        yield directory
    finally:
        shutil.rmtree(directory)


def audit_restore(snapshot):
    with restoration_directory() as directory:
        saved = directory / "snapshot"
        current = directory / "current"
        shutil.copytree(SITE, current)
        with ZipFile(snapshot) as archive:
            prefix = "amirlan-portfolio/site/"
            for member in archive.infolist():
                if member.filename.startswith(prefix) and not member.is_dir():
                    relative = Path(member.filename.removeprefix(prefix))
                    require(not relative.is_absolute() and ".." not in relative.parts, "unsafe archive member")
                    target = saved / relative
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes(archive.read(member.filename))
        saved_names = sorted(file.relative_to(saved).as_posix() for file in saved.rglob("*") if file.is_file())
        require(not any("portrait" in name for name in saved_names), "archive contains a portrait")
        print("Withheld snapshot public files: " + ", ".join(saved_names))
        for directory, expected_portrait in ((saved, False), (current, True)):
            with serve(directory) as origin:
                for code, route in LOCALES.items():
                    with urlopen(origin + route, timeout=5) as response:
                        body = response.read().decode("utf-8")
                        require(response.status == 200, code + " HTTP response")
                    parsed = html.document_fromstring(body)
                    require(bool(parsed.xpath("//main//img")) == expected_portrait, code + " portrait variant")
                    require(bool(parsed.xpath("//main//h1")), code + " missing introduction")
                for file in (directory / "assets").rglob("*"):
                    if file.is_file():
                        with urlopen(origin + "/" + file.relative_to(directory).as_posix(), timeout=5) as response:
                            require(response.status == 200 and response.read() == file.read_bytes(), str(file))
            print(f"{directory.name}: all 3 locale routes and retained assets served from isolated copy, no build.")


def ratio(hex_a, hex_b):
    def luminosity(color):
        channels = [int(color[i:i + 2], 16) / 255 for i in (0, 2, 4)]
        return sum(f * (c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
                   for f, c in zip((0.2126, 0.7152, 0.0722), channels))
    low, high = sorted(map(luminosity, (hex_a, hex_b)))
    return (high + 0.05) / (low + 0.05)


def main():
    files = {item.relative_to(SITE).as_posix(): sha256(item.read_bytes()).hexdigest()
             for item in SITE.rglob("*") if item.is_file()}
    require(set(files) == WEB_FILES, "unexpected file in deployable root")
    for name, digest in sorted(files.items()):
        print(f"SHA-256 {digest}  site/{name}")
    content = content_keys()
    for code, route in LOCALES.items():
        audit_locale(code, route, content)
    snapshot = ROOT / "snapshots/first-usable-implementation.zip"
    print(f"First snapshot SHA-256 {sha256(snapshot.read_bytes()).hexdigest()}")
    audit_webp()
    audit_secrets(snapshot)
    audit_restore(snapshot)
    count = subprocess.run(["git", "rev-list", "--all", "--count"], cwd=ROOT, capture_output=True, text=True, check=True)
    print("Repository commits reachable from refs: " + count.stdout.strip())
    for label, first, second, minimum in (
        ("main text on navy", "f3f2fa", "0b1020", 4.5),
        ("secondary text on panel", "bfc7dd", "151d32", 4.5),
        ("primary link on navy", "c4b5fd", "0b1020", 4.5),
        ("accent text on award gradient endpoint", "c4b5fd", "201d3a", 4.5),
        ("secondary text on award gradient endpoint", "bfc7dd", "201d3a", 4.5),
        ("hero text on conservative grid composite", "f3f2fa", "45366c", 3.0),
        ("hero accent on conservative grid composite", "c4b5fd", "45366c", 3.0),
        ("hero paragraph on conservative grid composite", "bfc7dd", "45366c", 4.5),
        ("button label on accent", "0b1020", "c4b5fd", 4.5),
        ("outlined button text", "c4b5fd", "151b31", 4.5),
        ("focus outline on header", "d8ccff", "101528", 3.0),
        ("outline border on panel", "8677be", "151d32", 3.0),
    ):
        value = ratio(first, second)
        print(f"Contrast {label}: {value:.2f}:1, minimum {minimum}:1")
        require(value >= minimum, label + " contrast")


if __name__ == "__main__":
    main()
