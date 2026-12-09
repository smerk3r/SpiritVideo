# Go diagnostics service

A small local diagnostics endpoint independent from the Python rendering API.

Run:
```bash
go run .
```

Then open `http://127.0.0.1:8766/health`. It reports whether FFmpeg can be found on PATH. It does not expose a remote rendering endpoint.