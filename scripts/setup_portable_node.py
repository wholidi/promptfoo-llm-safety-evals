"""Download and verify the approved official Node.js ZIP inside this project."""

from hashlib import sha256
from pathlib import Path
from urllib.request import ProxyHandler, build_opener
from zipfile import ZipFile


PROJECT = Path(__file__).resolve().parents[1]
RUNTIME = PROJECT / ".runtime"
ARCHIVE_NAME = "node-v24.23.0-win-x64.zip"
ARCHIVE = RUNTIME / ARCHIVE_NAME
CHECKSUMS = RUNTIME / "SHASUMS256.txt"
EXTRACTED = RUNTIME / "node-v24.23.0-win-x64"
BASE_URL = "https://nodejs.org/dist/v24.23.0/"
PUBLISHED_SHA256 = "7f8cb5585b380e593928948c25f94dedea987f5f5a8d51fbbf3b2a1511cc8772"


def download(opener, name: str, destination: Path) -> None:
    with opener.open(BASE_URL + name, timeout=60) as response, destination.open("wb") as out:
        if response.status != 200:
            raise RuntimeError(f"Download failed for {name}: HTTP {response.status}")
        while chunk := response.read(1024 * 1024):
            out.write(chunk)


def main() -> None:
    if EXTRACTED.exists():
        raise RuntimeError(f"Runtime destination already exists: {EXTRACTED}")
    RUNTIME.mkdir(exist_ok=True)

    # The shell's configured proxy is unavailable. Connect directly to nodejs.org.
    opener = build_opener(ProxyHandler({}))
    download(opener, ARCHIVE_NAME, ARCHIVE)
    download(opener, "SHASUMS256.txt", CHECKSUMS)

    entries = [
        line.split()
        for line in CHECKSUMS.read_text(encoding="ascii").splitlines()
        if line.endswith("  " + ARCHIVE_NAME)
    ]
    if len(entries) != 1 or len(entries[0]) != 2:
        raise RuntimeError("Archive entry missing or duplicated in official checksum list")
    listed_hash, listed_name = entries[0]
    if listed_name != ARCHIVE_NAME or listed_hash.lower() != PUBLISHED_SHA256:
        raise RuntimeError("Official checksum list differs from the published release checksum")

    digest = sha256()
    with ARCHIVE.open("rb") as stream:
        while chunk := stream.read(1024 * 1024):
            digest.update(chunk)
    actual_hash = digest.hexdigest()
    if actual_hash != PUBLISHED_SHA256:
        raise RuntimeError(f"Archive SHA-256 mismatch: {actual_hash}")

    with ZipFile(ARCHIVE) as zip_file:
        root = RUNTIME.resolve()
        for member in zip_file.namelist():
            if not (RUNTIME / member).resolve().is_relative_to(root):
                raise RuntimeError(f"Archive path escapes runtime directory: {member}")
        zip_file.extractall(RUNTIME)

    if not (EXTRACTED / "node.exe").is_file() or not (EXTRACTED / "npm.cmd").is_file():
        raise RuntimeError("Verified archive did not contain expected Node.js executables")

    print(f"Verified SHA-256: {actual_hash}")
    print(f"Node.js executable: {EXTRACTED / 'node.exe'}")
    print(f"npm executable: {EXTRACTED / 'npm.cmd'}")


if __name__ == "__main__":
    main()
