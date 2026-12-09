# SpiritVideo

Cross-platform starter video editor by ProjectFixDev.

## Source modules
- `desktop/`: React + TypeScript + Vite Vibe Glass interface
- `backend/`: Python FastAPI local video renderer using FFmpeg
- `android/`: Kotlin Android starter
- `windows-helper/`: C# FFmpeg/system diagnostic helper
- `native-probe/`: C++ FFmpeg check
- `installer/`: NSIS Windows setup template
- `.github/workflows/`: GitHub Actions CI

This is an initial starter, not a finished production editor. The first renderer joins video clips and optionally adds a music track. Advanced timeline editing, effect presets, template marketplace, animated typography and final platform packaging remain future work.

## Backend
Install Python 3.11+ and FFmpeg, then:
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# Linux: source .venv/bin/activate
pip install -e .
uvicorn spiritvideo_api.main:app --reload --host 127.0.0.1 --port 8765
```

## Desktop
```bash
cd desktop
npm install
npm run dev
```

Open `android/` in Android Studio for the Kotlin shell. Build the desktop package before compiling `installer/SpiritVideo.nsi` with NSIS. Never commit secrets, signing keys or private certificates.
