"""Bereitet ein neues Plakat auf.

Nimmt die zuletzt hochgeladene Datei aus dem Ordner plakat-hochladen/
(Bild oder PDF, beliebiger Dateiname), macht daraus eine handliche
plakat.jpg im Hauptordner und leert den Upload-Ordner wieder.
Eine direkt ersetzte, zu große plakat.jpg wird ebenfalls verkleinert.
"""
import pathlib
import subprocess

from PIL import Image, ImageOps

try:
    import pillow_heif  # iPhone-Fotos (HEIC)
    pillow_heif.register_heif_opener()
except ImportError:
    pass

ROOT = pathlib.Path(__file__).resolve().parent.parent
INBOX = ROOT / "plakat-hochladen"
TARGET = ROOT / "plakat.jpg"
KEEP = {"liesmich.md", "readme.md", ".gitkeep"}
MAX_W, MAX_H = 1000, 1500
MAX_BYTES = 400_000


def commit_time(path):
    out = subprocess.run(["git", "log", "-1", "--format=%ct", "--", str(path)],
                         cwd=ROOT, capture_output=True, text=True).stdout.strip()
    return int(out or 0)


def open_any(path):
    if path.suffix.lower() == ".pdf":
        try:
            import pymupdf as fitz
        except ImportError:
            import fitz  # ältere PyMuPDF-Versionen
        doc = fitz.open(path)
        pix = doc[0].get_pixmap(dpi=150)
        return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    img = Image.open(path)
    img = ImageOps.exif_transpose(img)
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA")
        bg = Image.new("RGB", img.size, "white")
        bg.paste(img, mask=img.split()[-1])
        img = bg
    return img.convert("RGB")


def save(img):
    img.thumbnail((MAX_W, MAX_H), Image.LANCZOS)
    img.save(TARGET, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"plakat.jpg geschrieben: {img.size[0]}x{img.size[1]} px, {TARGET.stat().st_size // 1024} KB")


def main():
    uploads = [p for p in INBOX.iterdir()
               if p.is_file() and p.name.lower() not in KEEP] if INBOX.exists() else []
    if uploads:
        newest = max(uploads, key=lambda p: (commit_time(p), p.stat().st_mtime))
        print(f"Neues Plakat gefunden: {newest.name}")
        try:
            save(open_any(newest))
        except Exception as e:
            # Nicht abbrechen, damit die Webseite trotzdem aktualisiert wird – altes Plakat bleibt.
            print(f"::warning::Die Datei '{newest.name}' konnte nicht als Bild gelesen werden ({e}). "
                  "Das alte Plakat bleibt. Bitte ein JPG, PNG, HEIC oder PDF hochladen.")
        for p in uploads:
            p.unlink()
        return

    if TARGET.exists():
        img = Image.open(TARGET)
        if img.width > MAX_W or img.height > MAX_H or TARGET.stat().st_size > MAX_BYTES or img.format != "JPEG":
            print("plakat.jpg ist zu groß – wird verkleinert.")
            save(open_any(TARGET))
        else:
            print("plakat.jpg ist in Ordnung.")


if __name__ == "__main__":
    main()
