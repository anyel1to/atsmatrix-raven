# ATS MATRIX RAVEN — Windows Command Center

Official desktop runtime for **Windows 10 / 11 (x64)**.

Publisher: **ATS MATRIX**  
Product: **RAVEN 1.0.1**  
App ID: `com.atsmatrix.raven`  
Executable: `ATS-MATRIX-RAVEN.exe`

## Download

GitHub Release (recommended):

**[v1.0.1 — ATS-MATRIX-RAVEN-1.0.1-win.zip](https://github.com/anyel1to/ATSMATRIX-SYSTEM-TRACKER-ALPR/releases/tag/v1.0.1)**

SHA-256: `2c6052a41fb6c7a2bd7d49b42c695b1f595393e90706df9303d111d3cc17492f`

## Install

1. Download the ZIP from the release page.
2. Extract to `C:\Program Files\ATS MATRIX\RAVEN` or any folder you own.
3. Run `ATS-MATRIX-RAVEN.exe`.
4. If Microsoft SmartScreen appears: **More info → Run anyway**. This preview is not Authenticode-signed.
5. Allow camera access when you connect a USB webcam (video only).

Pin the EXE to the taskbar. Use **View → Wall fullscreen** on a duty monitor.

## What the EXE is

A native Windows shell around the RAVEN command center:

- Splash and ATS MATRIX window chrome
- System tray
- Windows toast on hotlist hits
- USB webcam + IP cameras (HLS, snapshot, MJPEG)
- Single-instance lock
- Local engine on `127.0.0.1` (not a public server)

## Build from source

```
npm install
npm run dist:win
```

Artifacts land in `release/` (`ATS-MATRIX-RAVEN-*.zip`). The 162 MB payload is Electron + the command-center engine. It is **not** committed to git (GitHub file limit). Ship it as a Release asset.

## License

Copyright © 2026 ATS MATRIX (Anyelo). All rights reserved.  
See [LICENSE](../LICENSE) and [THIRD-PARTY-LICENSES.md](./THIRD-PARTY-LICENSES.md).

Independent product. Not affiliated with Flock Safety.
