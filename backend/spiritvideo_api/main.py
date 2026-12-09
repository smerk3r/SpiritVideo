from pathlib import Path
import shutil
import subprocess
import uuid

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

ROOT = Path.home() / "SpiritVideo"
EXPORTS = ROOT / "exports"
WORK = ROOT / "work"
EXPORTS.mkdir(parents=True, exist_ok=True)
WORK.mkdir(parents=True, exist_ok=True)

app = FastAPI(title="SpiritVideo Local API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

VIDEO_EXT = {".mp4", ".mov", ".mkv", ".webm"}
AUDIO_EXT = {".mp3", ".wav", ".m4a", ".aac", ".ogg"}
MAX_BYTES = 800 * 1024 * 1024


@app.get("/health")
def health():
    return {"ok": True, "app": "SpiritVideo", "ffmpeg": shutil.which("ffmpeg") is not None}


@app.post("/render")
async def render(
    clips: list[UploadFile] = File(...),
    music: UploadFile | None = File(default=None),
    quality: str = Form(default="1080p"),
):
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise HTTPException(503, "FFmpeg is not installed or not on PATH.")
    heights = {"720p": 720, "1080p": 1080, "1440p": 1440, "2160p": 2160}
    if quality not in heights:
        raise HTTPException(400, "Unsupported quality.")
    if not clips:
        raise HTTPException(400, "Upload at least one video.")

    job = uuid.uuid4().hex
    folder = WORK / job
    folder.mkdir()
    output = EXPORTS / f"SpiritVideo_{job}.mp4"
    try:
        paths = []
        for i, item in enumerate(clips):
            ext = Path(item.filename or "").suffix.lower()
            if ext not in VIDEO_EXT:
                raise HTTPException(400, f"Unsupported video format: {ext or 'unknown'}")
            data = await item.read(MAX_BYTES + 1)
            if len(data) > MAX_BYTES:
                raise HTTPException(413, "A video exceeds the 800 MB limit.")
            target = folder / f"clip_{i}{ext}"
            target.write_bytes(data)
            paths.append(target)

        concat = folder / "concat.txt"
        concat.write_text("".join(f"file '{p.as_posix()}'\n" for p in paths), encoding="utf-8")
        cmd = [ffmpeg, "-y", "-f", "concat", "-safe", "0", "-i", str(concat),
               "-vf", f"scale=-2:{heights[quality]}", "-c:v", "libx264",
               "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
               "-c:a", "aac", "-b:a", "192k"]
        if music:
            ext = Path(music.filename or "").suffix.lower()
            if ext not in AUDIO_EXT:
                raise HTTPException(400, "Unsupported music format.")
            data = await music.read(MAX_BYTES + 1)
            if len(data) > MAX_BYTES:
                raise HTTPException(413, "Music exceeds the 800 MB limit.")
            audio = folder / f"music{ext}"
            audio.write_bytes(data)
            cmd += ["-stream_loop", "-1", "-i", str(audio), "-shortest",
                    "-map", "0:v:0", "-map", "1:a:0"]
        cmd.append(str(output))
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=3600)
        if result.returncode:
            raise HTTPException(500, "FFmpeg error: " + result.stderr[-1000:])
        return {"ok": True, "file": str(output), "quality": quality, "job_id": job}
    except subprocess.TimeoutExpired:
        raise HTTPException(504, "Render timed out.")
    finally:
        shutil.rmtree(folder, ignore_errors=True)
