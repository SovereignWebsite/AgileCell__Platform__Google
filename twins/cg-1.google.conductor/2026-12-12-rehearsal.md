# Reproduce the offline visit from 12 December 2026

The [handover](2026-12-12-handover.md) gives the simpler local-server method. This optional recipe preserves the one-file demonstration independently of chat downloads. It uses Python 3.10 or later and Node 24. It reads the pinned source, checks the G17 module digests, embeds the fictional questionnaire and disables network access with a content security policy.

Use an empty working directory with the following inputs.

- Put the [template checkout at 1199eb5](https://github.com/SovereignWebsite/Site__Template__Health-Check/tree/1199eb55a8d8d94cbd951259c43002019fff10fc) in `mvp/`.
- Copy the [pinned product manifest](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check/blob/5a4abaa/docs/proof-h14/vendor/g17/manifest.json) to `proof-h14/vendor/g17/manifest.json` in the same working directory.
- Save the code below as `build-visit-offline.py` beside the two directories and run `python3 build-visit-offline.py`. It writes `Health-Check-Rehearsal.html` in that directory. Open it in a current browser. With LF line endings the original SHA-256 is `2a5970bfe9829b1948cfef36e4a15a006c06c543f6c3aaad72363ef2a2b4ba55`.

This is for the pinned synthetic rehearsal only. The original three UI tests also passed on the extracted inline module with a minimal DOM and network access blocked. Browser layout and Google access require separate checks.

```python
"""Build the standalone rehearsal from the local site. No packages or network needed."""
import base64
import hashlib
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "mvp/site"
OUTPUT = ROOT / "Health-Check-Rehearsal.html"
VENDOR = Path("vendor/g17/v0.1.1")
MANIFEST = ROOT / "proof-h14/vendor/g17/manifest.json"

# Named local imports, exports and re-exports are the only module syntax in this app.
LINK = re.compile(r"""^(import|export)\s+(\{[^{}]*\}|\*\s+as\s+\w+)\s+from\s+['"](\.\.?/[^'"]+\.mjs)['"]\s*;""", re.M)
DECL = re.compile(r"^export\s+(?:(?:async\s+)?function|class|let|const|var)\s+(\w+)", re.M)


def verified_modules(directory):
    manifest = json.loads(MANIFEST.read_text())
    if manifest["version"] != VENDOR.name or directory.resolve() != directory:
        raise ValueError("Unexpected G17 directory or version")
    expected = {f["path"]: f["integrity"] for f in manifest["files"] if f["path"].endswith(".mjs")}
    actual = {str(path.relative_to(directory)) for path in directory.rglob("*.mjs")}
    if not actual or actual != set(expected):
        raise ValueError("G17 modules do not match the release manifest")
    sources = {}
    for name, integrity in expected.items():
        path = directory / name
        if path.parent != directory or path.is_symlink():
            raise ValueError(f"Unexpected G17 file path: {name}")
        data = path.read_bytes()
        if "sha384-" + base64.b64encode(hashlib.sha384(data).digest()).decode() != integrity:
            raise ValueError(f"G17 SHA-384 mismatch: {name}")
        sources[path] = data.decode("utf-8")
    return sources


def bundle(site):
    site = site.resolve()
    js = site / "js"
    vendor = verified_modules(site / VENDOR)
    questions = json.loads((site / "data/questions.json").read_text())["questions"]
    if len(questions) != 18:
        raise ValueError("Unexpected question count")
    modules, loading, chunks = {}, set(), []

    def module(path):
        path = path.resolve()
        if (not path.is_relative_to(js) and path not in vendor) or path in loading:
            raise ValueError(f"Invalid or cyclic import at {path}")
        if path in modules:
            return modules[path]
        loading.add(path)
        source = vendor[path] if path in vendor else path.read_text()
        exports = []

        def dependency(match):
            kind, names, target = match.groups()
            dep = module(path.parent / target)
            if names.startswith("*"):
                if kind != "import":
                    raise ValueError("Unsupported export")
                return f"const {names.split()[-1]} = {dep};"
            bindings = []
            for name in names[1:-1].split(","):
                if not name.strip():
                    continue
                original, *rename = re.split(r"\s+as\s+", name.strip())
                alias = rename[0] if rename else original
                if kind == "export":
                    exports.append(f"{alias}: {dep}.{original}")
                else:
                    bindings.append(f"{original}: {alias}" if rename else original)
            return "const {" + ", ".join(bindings) + "} = " + dep + ";" if bindings else ""

        source = LINK.sub(dependency, source)
        exports.extend(DECL.findall(source))
        # G17 also declares a second constant on the same export line.
        for line in re.findall(r"^export const [A-Z_0-9]+ = \d+,.*?;", source, re.M):
            exports.extend(re.findall(r",\s*(\w+)\s*=", line))
        source = re.sub(r"^export\s+(?=(?:async\s+)?(?:function|class|let|const|var)\s)", "", source, flags=re.M)
        if re.search(r"^\s*(?:export|import)\s|\bimport\s*\(", source, re.M):
            raise ValueError(f"Unbundled module syntax in {path}")
        label = f"unit{len(modules)}"
        modules[path] = label
        loading.remove(path)
        chunks.append(f"// {path.relative_to(site)}\nconst {label} = (() => {{\n{source}\nreturn {{ {', '.join(exports)} }};\n}})();\n")
        return label

    entry = module(js / "visit.mjs")
    if not vendor.keys() <= modules.keys():
        raise ValueError("The visit must use the verified G17 modules")
    data = json.dumps(questions, separators=(",", ":")).replace("<", r"\u003c")
    # The app uses injected local credentials and services only. Block any fallback
    # fetch in the module scope as well as at the document policy level.
    code = """
const fetch = () => { throw Error('Network disabled in the offline rehearsal.'); };
""" + "\n".join(chunks) + """
const { mountVisit } = """ + entry + """;
const questions = """ + data + """;
mountVisit(document, questions, false);
"""
    if "</script" in code.lower() or "accounts.google.com/gsi/" in code:
        raise ValueError("Unexpected script markup or GIS dependency")
    subprocess.run(["node", "--input-type=module", "--check"], input=code, text=True, check=True)
    return code


def digest(source):
    return "'sha256-" + base64.b64encode(hashlib.sha256(source.encode()).digest()).decode() + "'"


def build(site=SITE):
    script = bundle(site)
    css = (site / "assets/visit.css").read_text()
    if re.search(r"</style|@import|url\(\s*['\"]?(?!data:|#)[^'\"\s)]", css, re.I):
        raise ValueError("Unexpected markup or non-local CSS resource")
    policy = ("default-src 'none'; script-src " + digest(script) + "; style-src " + digest(css)
              + "; connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-src 'none'; img-src data:")
    html = (site / "visit/index.html").read_text()
    if '<body data-mode="rehearsal">' not in html:
        raise ValueError("Expected the rehearsal template")
    html = re.sub(r'<meta (?:property="og:|name="twitter:)[^>]*>\s*|<link [^>]*>\s*|<script\b[^>]*>.*?</script>\s*', "", html, flags=re.S)
    html = re.sub(r'<nav aria-label="Health check">.*?</nav>|<footer\b[^>]*>.*?</footer>', "", html, flags=re.S)
    html = html.replace('class="brand" href="../"', 'class="brand" href="#main"')
    html = html.replace("<strong>Rehearsal</strong>", "<strong>Offline rehearsal</strong>")
    html = html.replace("Share only with a test account you control.", "No accounts are connected. No email will be sent.")
    html = html.replace("<title>Health check | Rehearse a visit</title>", "<title>Health check | Offline rehearsal</title>")
    html, count = re.subn(r'(<meta http-equiv="Content-Security-Policy" content=")[^"]+', lambda m: m[1] + policy, html)
    if count != 1 or re.search(r'\b(?:href|src|action)="(?!#main")', html):
        raise ValueError("Check policy and links in the rehearsal template")
    html = html.replace("</head>", "<style>" + css + "</style>\n</head>")
    return html.replace("</body>", '<script type="module">' + script + "</script>\n</body>")


if __name__ == "__main__":
    OUTPUT.write_text(build(), encoding="utf-8")
    print(f"{OUTPUT.name} ({OUTPUT.stat().st_size:,} bytes)")
```
