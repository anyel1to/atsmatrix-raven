# ◈ ATSMATRIX // SYSTEM TRACKER ALPR

**RAVEN — Street-level vehicle intelligence**

[![Product](https://img.shields.io/badge/Product-RAVEN-5ee0c8?style=for-the-badge)](https://github.com/anyel1to/ATSMATRIX-SYSTEM-TRACKER-ALPR)
[![Company](https://img.shields.io/badge/ATSMATRIX-Technologies-0ea5e9?style=for-the-badge)](https://atsmatrix.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#stack)
[![SQL](https://img.shields.io/badge/SQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)](#stack)
[![Windows](https://img.shields.io/badge/Windows-Command%20Center-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/anyel1to/ATSMATRIX-SYSTEM-TRACKER-ALPR/releases/tag/v1.0.1)
[![License](https://img.shields.io/badge/License-ATS%20MATRIX%20Proprietary-334155?style=for-the-badge)](./LICENSE)

> Crime arrives in a vehicle. Most cameras only notice after.  
> **RAVEN** is the ATS MATRIX command center that reads plates while the car is still on the property.

Connect USB webcams and IP cameras you already own. Live wall. ALPR. Hotlist. Known residents. Search. Map. Analytics. On-demand PDF export. **Official Windows EXE.**

Independent product. Not affiliated with Flock Safety or any law-enforcement bureau.

https://github.com/user-attachments/assets/7151aa76-cbf0-49e2-b02a-ccbb6669aed4


---

## Live command center

![RAVEN live wall](screenshots/app-builder-built.png)

| Surface | What operators get |
| --- | --- |
| **Live wall** | Multi-camera grid, capture-zone boxes, plate chips, HUD |
| **Reads** | Search plate / make / color / camera / hot-known-unknown |
| **Hotlist** | Stolen, BOLO, missing, custom — audio ping + acknowledge |
| **Cameras** | USB, IP snapshot, MJPEG, HLS, or simulated neighborhood scenes |
| **Map** | Cutler Trace site plan with FOV cones and live vehicle dots |
| **Analytics** | 24h volume, unique plates, last-hour rate, hot hits |
| **Windows** | Official x64 Command Center — extract ZIP, run `ATS-MATRIX-RAVEN.exe` |

![Reads](screenshots/reads.png)
![Map](screenshots/map.png)
![Analytics](screenshots/analytics.png)

---

## Pitch

A DVR stores hours nobody will watch. When a converter is cut or a stolen car rolls a gate, the only question that matters is **which plate, which camera, what time**.

ATS MATRIX built RAVEN so that answer lands **while the vehicle is still on the property**.

| Typical LPR service | RAVEN by ATS MATRIX |
| --- | --- |
| Vendor poles, vendor install | USB, existing IP, or demo scenes |
| Procurement cycle | Open the command center |
| Often LE-gated hotlists | Your plates, your reasons |
| Residents rarely first-class | Known roster on every read |
| Export and hope | Search plate, make, color, camera, tag |
| Their network | ATS MATRIX · RAVEN |

**Who it is for:** HOAs, gated communities, apartment and warehouse lots, houses of worship, schools, and operators who cannot wait on a municipal LPR contract.

**Who it is not:** a police system, a Flock Safety product, or a warrant tool. It is property-side intelligence under ATS MATRIX control.

Full 10-page brief: [docs/PRODUCT-BRIEF.md](./docs/PRODUCT-BRIEF.md)

---

## Cameras

| Source | How it connects | Detection |
| --- | --- | --- |
| USB / webcam | Browser camera permission | On-device motion. Identify sends a frame to Grok vision |
| IP snapshot | HTTP JPEG URL | Display live; identify on demand |
| IP MJPEG | Motion JPEG stream | Continuous video on the wall |
| IP HLS | `.m3u8` from NVR or camera | Low-latency playback |
| Simulated scene | ATS MATRIX neighborhood engine | Full ALPR: plate, make, color, type, direction, hotlist |

RTSP stays on the NVR. Point RAVEN at the HTTP snapshot, MJPEG, or HLS URL the recorder already publishes.

Design goal: **video stays smooth. Detection is an overlay, never a hitch in the feed.**

---

## Intelligence

- **On-device ALPR** on simulated cameras — plate, type, color, make without a network round-trip.
- **Motion first** on USB / IP — boxes without shipping every frame to a model.
- **Identify** on a USB tile — Grok vision returns vehicles and plates, then hotlist / known matching.
- **Hotlist engine** — normalized plates (spaces and dashes ignored). Stolen, BOLO, missing, or custom.
- **Known residents** — regulars are labeled, not alarmed.
- **PDF generation** — Brief exports the product deck. Analytics exports a live operations report. Reads exports the current search.

A read contains plate and confidence, color and make, type, camera, inbound or outbound, snapshot when available, and hot / known flags.

---

## Responsible use

ALPR is sensitive. ATS MATRIX ships RAVEN for **lawful property security**.

- Record only areas you are legally allowed to observe.
- Do not impersonate law enforcement or enroll plates for harassment.
- Florida and many states require all-party consent for **audio**. The USB path requests video only.
- Treat hotlists as perishable. Document why a plate is watched.
- If you share a read with police, share the minimum: plate, time, camera, direction, snapshot.
- Tell residents cameras are in use.

See [SECURITY.md](./SECURITY.md). This is not legal advice.

---

## Stack

| Language | Role |
| --- | --- |
| **TypeScript** | Command center, ALPR engine, camera wall, hotlist, map, PDF export |
| **CSS** | Design tokens, ops-center theme |
| **SQL** | Persistence migrations |
| **HTML** | Product brief and install surfaces |

## Windows Command Center

Official runtime: **ATS MATRIX RAVEN for Windows 10/11 x64**.

**[Download v1.0.1 ZIP](https://github.com/anyel1to/ATSMATRIX-SYSTEM-TRACKER-ALPR/releases/download/v1.0.1/ATS-MATRIX-RAVEN-1.0.1-win.zip)** · [Release notes](https://github.com/anyel1to/ATSMATRIX-SYSTEM-TRACKER-ALPR/releases/tag/v1.0.1) · [Windows guide](./docs/WINDOWS.md)

| | |
| --- | --- |
| Artifact | `ATS-MATRIX-RAVEN-1.0.1-win.zip` |
| Run | Extract → `ATS-MATRIX-RAVEN.exe` |
| SHA-256 | `2c6052a4…cc17492f` |
| App ID | `com.atsmatrix.raven` |
| Publisher | ATS MATRIX |

Native window, splash, tray, Windows toasts on hot hits, USB cameras, wall fullscreen. Preview builds are unsigned — SmartScreen may warn.

The ZIP is a GitHub **Release** asset (too large for git). Source for the shell lives in [`desktop/`](./desktop/).

Operator state (cameras, hotlist, known plates, reads) persists in the browser. Simulated Cutler Trace traffic is demonstration data.

---

## License

Copyright © 2026 **ATS MATRIX** (Anyelo). All rights reserved.

Original RAVEN command-center code, Cutler Trace simulation, branding, and product brief are licensed under the [ATS MATRIX Product License](./LICENSE).

Open-source components keep their own terms (MIT, ISC, Apache-2.0). See [docs/THIRD-PARTY-LICENSES.md](./docs/THIRD-PARTY-LICENSES.md).

---

## Family

- [ATSMATRIX // LEAD SWARM](https://github.com/anyel1to/ATSMATRIX-LEAD-SWARM)
- [ATSMATRIX // NEXUS](https://github.com/anyel1to/ATSMATRIX-NEXUS)
- [ATSMATRIX // AGENT GRAPH](https://github.com/anyel1to/ATSMATRIX-AGENT-GRAPH)
- [ATSMATRIX // HORIZON](https://github.com/anyel1to/ATSMATRIX-HORIZON)

---

**◈ ATSMATRIX** — Building smarter technology through innovation & software.  
Anyelo · ATS MATRIX · [atsmatrix.com](https://atsmatrix.com) · Command center edition · August 2026
