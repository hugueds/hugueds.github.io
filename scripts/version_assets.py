"""Refresh local asset URLs after editing the site's artwork, scripts or CSS."""
import re
from hashlib import sha256
from pathlib import Path

root = Path(__file__).resolve().parents[1]


def version(match):
    path = match[1]
    digest = sha256((root / path).read_bytes()).hexdigest()[:10]
    return f"{path}?v={digest}"


# Finish the CSS image references before hashing the stylesheet itself.
for file in [root / "style.css", *root.rglob("*.html")]:
    original = file.read_text(encoding="utf-8")
    updated = re.sub(
        r'(art/[\w-]+\.(?:png|svg)|style\.css|(?:scene|atmosphere)\.js)'
        r'(?:\?v=[0-9a-f]+)?(?=["\)])',
        version,
        original,
    )
    if original != updated:
        file.write_text(updated, encoding="utf-8")
