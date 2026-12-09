# SpiritVideo

Cross-platform video-editing project by **ProjectFixDev**.

## Languages and modules

| Language | Module | Responsibility |
|---|---|---|
| Python | `backend/` | FastAPI local rendering API using FFmpeg |
| TypeScript / JavaScript | `desktop/` | React desktop interface and template catalog |
| Kotlin | `android/` | Android application shell |
| Java | `modules/java/` | Typed, searchable edit-template catalog |
| C# | `windows-helper/` | Windows and FFmpeg diagnostics |
| C | `modules/c/` | Native media-extension classifier |
| C++ | `native-probe/` | FFmpeg availability probe |
| Rust | `modules/rust/` | Media file classification and project-name validation |
| Go | `modules/go/` | Local diagnostics HTTP endpoint |
| Swift | `modules/swift/` | Native Apple media metadata model |
| NSIS | `installer/` | Windows installer template |
| YAML | `.github/workflows/` | Automated CI checks |

## Current functionality

- Vibe Glass-inspired desktop UI with Edit, Banner and Text sections.
- Python API can concatenate uploaded video clips and optionally add a music track through FFmpeg.
- Selectable output sizes: 720p, 1080p, 1440p and 2160p.
- Searchable starter template metadata in TypeScript and Java.
- Native helper modules for media-file classification and FFmpeg diagnostics.

## Important status

This is an actively expandable starter project, not yet a complete professional editor. The banner designer, text-to-video renderer, visual timeline, advanced effects/transitions, online template service, Android video rendering, signed release packages and fully interactive setup options still need implementation. The NSIS script is a template and expects packaged desktop files in `desktop/release/`.

## Run the Python backend

Install Python 3.11+ and FFmpeg, then:
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# Linux: source .venv/bin/activate
pip install -e .
uvicorn spiritvideo_api.main:app --reload --host 127.0.0.1 --port 8765
```

## Run the desktop interface

```bash
cd desktop
npm install
npm run dev
```

## Build individual modules

- Java 17+: see `modules/java/README.md`.
- Go 1.22+: run `cd modules/go && go run .`.
- Rust: run `cargo test --manifest-path modules/rust/Cargo.toml`.
- C: configure `modules/c` with CMake.
- C++: configure `native-probe` with CMake.
- Android: open `android/` in Android Studio.
- Windows installer: compile `installer/SpiritVideo.nsi` with NSIS after packaging the desktop app.

GitHub Actions workflows compile/check the supported modules on pushes and pull requests. Never commit signing keys, passwords, API keys or private certificates.
