"""Pinned open-licence fonts for Blender recipes that extrude lettering.

Font files are never committed: each one is downloaded once from its publisher's
release into shots/fonts/ (ignored by git) and checked against a SHA-256, so a
rebuild uses the same outlines on every machine. Only the extruded mesh, which
the licences allow, ends up in the repository. The one exception is src/fonts/kai.woff, a
small subset for lettering drawn on canvas, which tools/fonts.mjs makes from the same file.

Add a font here instead of loading one from a system path.
"""
import hashlib
import io
import tarfile
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[2]
CACHE = ROOT / "shots" / "fonts"

FONTS = {
    # SIL OFL 1.1 · https://github.com/lxgw/LxgwWenKai
    "lxgw-wenkai-medium": {
        "url": "https://github.com/lxgw/LxgwWenKai/releases/download/v1.530/LXGWWenKai-Medium.ttf",
        "sha256": "f4b8a34d1f838fe411540cb7c97b1c384ac9738a876c4104500bc42508b2312a",
    },
    # SIL OFL 1.1 · https://github.com/liberationfonts/liberation-fonts/releases/tag/2.1.5
    "liberation-serif-bold": {
        "url": "https://github.com/liberationfonts/liberation-fonts/files/7261482/liberation-fonts-ttf-2.1.5.tar.gz",
        "sha256": "7191c669bf38899f73a2094ed00f7b800553364f90e2637010a69c0e268f25d0",
        "member": "liberation-fonts-ttf-2.1.5/LiberationSerif-Bold.ttf",
    },
}


def font_path(name):
    """Return a local path to the pinned font, downloading and verifying it on first use."""
    spec = FONTS[name]
    target = CACHE / (name + ".ttf")
    if target.exists():
        return target
    request = Request(spec["url"], headers={"User-Agent": "build-hong-kong font fetch"})
    with urlopen(request, timeout=120) as response:
        data = response.read()
    digest = hashlib.sha256(data).hexdigest()
    if digest != spec["sha256"]:
        raise RuntimeError(f"{name}: downloaded file has SHA-256 {digest}, expected {spec['sha256']}")
    if "member" in spec:
        with tarfile.open(fileobj=io.BytesIO(data)) as archive:
            data = archive.extractfile(spec["member"]).read()
    CACHE.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    return target
