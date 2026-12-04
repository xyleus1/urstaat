"""Encode the landing player's motion and posters from the original GPU captures."""
from pathlib import Path
import os
import shutil
import subprocess

exports = Path(__file__).resolve().parent / "exports"
ffmpeg = os.environ.get("FFMPEG") or shutil.which("ffmpeg")
if not ffmpeg:
    import imageio_ffmpeg
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()

# Undo the capture's paper matte so screen blending reproduces the original
# ink and leaves the independently moving field visible through empty pixels.
matte = "format=rgb24,lutrgb=r='max(0,(val-8)*255/247)':g='max(0,(val-10)*255/245)':b='max(0,(val-11)*255/244)'"
for profile, width, crf in [("desktop", 1100, 24), ("mobile", 560, 22)]:
    source = exports / f"actuator-startup-{profile}.webm"
    base = [ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-threads", "2", "-i", str(source), "-an", "-filter_threads", "2"]
    surface = f"{matte},scale={width}:-2:flags=lanczos"
    subprocess.run(base + ["-vf", f"fps=24,{surface},format=yuv420p", "-c:v", "libx264",
        "-preset", "medium", "-tune", "animation", "-threads", "2", "-crf", str(crf),
        "-g", "48", "-movflags", "+faststart", str(exports / f"actuator-{profile}.mp4")], check=True)
    subprocess.run(base + ["-vf", f"fps=24,{surface},format=yuv420p", "-c:v", "libvpx-vp9",
        "-deadline", "good", "-cpu-used", "6", "-row-mt", "1", "-threads", "2", "-crf", "38", "-b:v", "0",
        "-g", "48", str(exports / f"actuator-{profile}.webm")], check=True)
    subprocess.run(base + ["-frames:v", "1", "-vf", f"{surface},format=rgb24",
        "-c:v", "libwebp", "-lossless", "1", "-compression_level", "6",
        str(exports / f"actuator-{profile}.webp")], check=True)
