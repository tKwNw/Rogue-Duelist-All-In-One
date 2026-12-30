"""Build the Pages directory from the verified public release. No ZIP code runs."""
import base64
import hashlib
import json
from pathlib import Path
import re
import sys
from zipfile import ZIP_DEFLATED, ZipFile

HERE = Path(__file__).resolve().parent
TABLES = {"cards/cards.json": "id", "packs.json": "id", "relics.json": "key", "characters.json": "key"}


def release_info(release):
    tag = release["tag_name"]
    if release["draft"] or release["prerelease"] or not re.fullmatch(r"v\d+\.\d+\.\d+", tag):
        raise ValueError("Expected a published stable release")
    version = tag[1:]
    name = f"Rogue_Duelist_All_In_One_{version}.zip"
    asset, = [a for a in release["assets"] if a["name"] == name and a["state"] == "uploaded"]
    if not re.fullmatch(r"sha256:[0-9a-f]{64}", asset.get("digest") or ""):
        raise ValueError("Missing GitHub asset digest")
    return version, asset


def build(release, source, output):
    version, asset = release_info(release)
    with source.open("rb") as f:
        digest = hashlib.file_digest(f, "sha256").hexdigest()
    if asset["digest"] != "sha256:" + digest:
        raise ValueError("Published asset digest mismatch")
    output.mkdir(exist_ok=False)
    with ZipFile(source) as full, ZipFile(output / "catalog.zip", "w", ZIP_DEFLATED) as small:
        manifest = json.loads(full.read("mod.json"))
        if manifest["id"] != "rd-complete-collection" or manifest["version"] != version:
            raise ValueError("Unexpected All-in-One manifest")
        small.writestr("mod.json", json.dumps({"id": manifest["id"], "version": version}))
        masks = json.loads(full.read("rd-modules/map.json"))["masks"]
        selected = {}
        for path, key in TABLES.items():
            rows = json.loads(full.read(path))["add"]
            if not rows or len({str(row[key]) for row in rows}) != len(rows):
                raise ValueError(f"Invalid {path}")
            print(path, len(rows))
            category = path.removesuffix(".json") + ".add"
            selected[category] = masks[category]
            if len(selected[category]) != len(rows):
                raise ValueError(f"Wrong module count for {path}")
            small.writestr(path, json.dumps({"add": rows}, ensure_ascii=False, separators=(",", ":")))
        small.writestr("rd-modules/map.json", json.dumps({"masks": selected}))
    html = (HERE / "template.html").read_text(encoding="utf-8")
    html = html.replace("/* CORE */", (HERE / "core.js").read_text(encoding="utf-8"))
    data = (output / "catalog.zip").read_bytes()
    catalog_hash = hashlib.sha256(data).hexdigest()
    (output / f"catalog-{catalog_hash}.zip").write_bytes(data)
    (output / "index.html").write_text(html, encoding="utf-8")
    offline = html.replace('const bundled = null', 'const bundled = ' + json.dumps({
        "version": version, "hash": catalog_hash, "data": base64.b64encode(data).decode("ascii")
    }))
    with ZipFile(output / "Mod-Maker-Companion.zip", "w", ZIP_DEFLATED) as package:
        package.writestr("Mod-Maker-Companion.html", offline)
        package.write(HERE / "offline.txt", "README.txt")
    (output / "version.json").write_text(json.dumps({
        "version": version, "digest": asset["digest"], "catalog": catalog_hash,
        "offline": hashlib.sha256((output / "Mod-Maker-Companion.zip").read_bytes()).hexdigest()
    }))


if __name__ == "__main__":
    metadata = json.loads(Path(sys.argv[1]).read_bytes())
    if len(sys.argv) == 2:
        print(release_info(metadata)[1]["name"])
    else:
        build(metadata, Path(sys.argv[2]), Path(sys.argv[3]))
