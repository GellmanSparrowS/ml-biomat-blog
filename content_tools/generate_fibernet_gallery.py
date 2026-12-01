"""Build the inline FiberNet animations from their original gallery files."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

MEDIA = Path(__file__).resolve().parents[1] / "static/images/fibernet/homepage"
SMOOTH = {"network-morph", "orientation-to-bundle", "electrothermal-switch", "leaf-venation-gnn"}
COMPACT = {"helical-recruitment", "spiderweb-adhesion", "leaf-venation-gnn"}



def sharpen_luminance(frame):
    gray = frame.convert("L")
    luma = np.asarray(gray, dtype=np.int16)
    detail = luma - np.asarray(gray.filter(ImageFilter.GaussianBlur(0.7)), dtype=np.int16)
    change = np.where(abs(detail) >= 3, np.clip(np.rint(0.5 * detail), -9, 9), 0)
    lower = np.asarray(gray.filter(ImageFilter.MinFilter(3)), dtype=np.int16) - luma
    upper = np.asarray(gray.filter(ImageFilter.MaxFilter(3)), dtype=np.int16) - luma
    rgb = np.asarray(frame, dtype=np.int16) + np.clip(change, lower, upper)[:, :, None]
    return Image.fromarray(np.uint8(np.clip(rgb, 0, 255)))


def draw_progress(frame, fraction):
    # Supersample only the small overlay. Keep a quiet track visible on either background.
    scale = 8
    side = round(frame.width * 12 / 1280)
    stroke = max(scale, round(side * 0.13 * scale))
    tile = Image.new("RGBA", (side * scale, side * scale))
    draw = ImageDraw.Draw(tile)
    inset = stroke // 2
    box = (inset, inset, tile.width - inset - 1, tile.height - inset - 1)
    draw.ellipse(box, outline=(18, 23, 32, 150), width=stroke + scale)
    draw.ellipse(box, outline=(166, 171, 177, 160), width=stroke)
    if fraction >= 1:
        draw.ellipse(box, outline=(255, 255, 255, 255), width=stroke)
    elif fraction > 0:
        draw.arc(box, -90, -90 + 360 * fraction, fill=(255, 255, 255, 255), width=stroke)
    tile = tile.resize((side, side), Image.Resampling.LANCZOS)
    margin = round(frame.width * 10 / 1280)
    frame.paste(tile, (frame.width - margin - side, frame.height - margin - side), tile)


def build_demo(original, selected=()):
    name = original.stem
    with Image.open(original) as source:
        frames, durations = [], []
        for i in range(source.n_frames):
            source.seek(i)
            frames.append(source.convert("RGB"))
            durations.append(source.info["duration"])
        loop = source.info.get("loop", 0)
    if len(frames) < 2 or any(d <= 0 for d in durations):
        raise ValueError(f"Invalid animation timeline in {original}")
    # The last displayed source frame holds the completed ring for its original duration.
    end = sum(durations[:-1])
    width = frames[0].width
    tiers = [
        ("mobile.avif", 704 if name in COMPACT else 768, dict(
            quality=49 if name in COMPACT else 65, speed=7 if name in COMPACT else 8,
            subsampling="4:2:0")),
        ("reading.avif", 960, dict(quality=70 if name in SMOOTH else 59, speed=6,
                                  subsampling="4:4:4")),
        ("progress.webp", width, dict(quality=85, method=3)),
    ]
    quality = 77 if name == "porous-fiber-flow" else 75 if name in SMOOTH else 64
    tiers.append(("desktop.avif", width, dict(quality=quality, speed=6, subsampling="4:4:4")))
    for suffix, target_width, options in tiers:
        if selected and suffix not in selected:
            continue
        dest = original.with_name(f"{name}-{suffix}")
        height = round(frames[0].height * target_width / width)
        output = []
        elapsed = 0
        for frame, duration in zip(frames, durations):
            item = (frame.copy() if width == target_width else
                    frame.resize((target_width, height), Image.Resampling.LANCZOS))
            if suffix == "reading.avif":
                item = sharpen_luminance(item)
            draw_progress(item, elapsed / end)
            output.append(item)
            elapsed += duration
        if dest.suffix == ".avif":
            options["max_threads"] = 3
        pending = dest.with_suffix(".pending" + dest.suffix)
        try:
            output[0].save(pending, save_all=True, append_images=output[1:],
                           duration=durations, loop=loop, **options)
            with Image.open(pending) as check:
                assert check.size == (target_width, height)
                assert check.n_frames == len(durations), dest
                for i, duration in enumerate(durations):
                    check.seek(i)
                    check.load()
                    assert check.info["duration"] == duration, (dest, i)
            pending.replace(dest)
        finally:
            pending.unlink(missing_ok=True)
        print(f"{dest.name} {dest.stat().st_size:,} bytes", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--jobs", type=int, default=2)
    parser.add_argument("--media", type=Path, default=MEDIA)
    parser.add_argument("--tier", action="append", choices=("desktop.avif", "mobile.avif", "reading.avif", "progress.webp"))
    parser.add_argument("names", nargs="*")
    args = parser.parse_args()
    originals = []
    for poster in sorted(args.media.glob("*-still.webp")):
        name = poster.name.removesuffix("-still.webp")
        if not args.names or name in args.names:
            originals.append(next(p for p in [args.media / (name + ext) for ext in (".webp", ".gif")] if p.exists()))
    if not originals:
        parser.error("No matching gallery source files")
    with ThreadPoolExecutor(args.jobs) as pool:
        list(pool.map(partial(build_demo, selected=args.tier), originals))

