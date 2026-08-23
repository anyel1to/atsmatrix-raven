# ATS MATRIX · RAVEN
## Product brief — command center edition — August 2026

**Confidential.** Prepared by ATS MATRIX (Anyelo) for operators, HOA boards, and property security teams.

---

### 01 · The pitch

Crime arrives in a vehicle. Most cameras only notice after.

A conventional DVR stores hours of footage nobody will watch. When a catalytic converter is cut, a package is taken, or a stolen car rolls through a gate, the question is always the same: *which plate, which camera, what time.*

ATS MATRIX built RAVEN so that question is answered while the vehicle is still on the property — not three days later in a grainy export.

RAVEN is a live ALPR command center. It connects USB webcams and IP cameras you already own, reads plates and vehicle traits in real time, and hits a hotlist the moment a watched car appears.

| The old stack | The RAVEN stack |
| --- | --- |
| Pole cameras. NVRs. A login nobody checks. Evidence if you already know when to scrub. Zero awareness at the gate. | Live wall. Plate, color, make. Known residents vs visitors vs hotlist. Searchable reads. A map. Alerts you can hear. |

**Who it is for.** HOAs, gated communities, apartment and warehouse lots, houses of worship, schools, and operators who cannot wait on a municipal LPR contract.

**Who it is not.** It is not a police system, not a Flock Safety product, and not a warrant tool. It is property-side intelligence under ATS MATRIX control.

---

### 02 · Command center

Operators live in the live wall. Everything else is a drill-down from a read, a camera, or a map pin.

| Surface | What it does |
| --- | --- |
| Live wall | Multi-camera grid with on-screen boxes, plate chips, REC HUD, and a live read ticker. Grid or single-camera focus. |
| Reads | Searchable history by plate, make, color, camera, and tag (hot / known / unknown). |
| Hotlist | Watch stolen, BOLO, missing-person, or custom plates. Acknowledge hits. Maintain a known-resident roster. |
| Cameras | Connect, name, locate, and toggle sources. USB, IP snapshot, MJPEG, HLS, or simulated scenes. |
| Map | Cutler Trace site plan with FOV cones, live vehicle dots, and hotlist highlights. |
| Analytics | 24-hour volume, unique plates, last-hour rate, hot hits, and reads by camera. |
| Brief | In-app 10-page pitch. Export PDF generates the deck on demand. |

**Demo site.** The command center ships with Cutler Trace: North Gate, Palm Court, Harbor Lot, Oak & 88th, Service Alley, and Marlin Drive. Vehicles, plates, residents, and a stolen-vehicle hotlist are live on first open.

---

### 03 · Cameras

RAVEN does not lock you into proprietary poles. If the browser can see the stream, RAVEN can put it on the wall.

| Source | Connection | Detection |
| --- | --- | --- |
| USB / webcam | Browser permission | Motion tracking. Optional Identify via Grok vision. |
| IP snapshot | HTTP JPEG URL | Display live. Identify on demand. |
| IP MJPEG | Motion JPEG URL | Continuous video. |
| IP HLS | `.m3u8` playlist | Low-latency playback. |
| Simulated scene | ATS MATRIX engine | Full ALPR: plate, make, color, type, direction, hotlist, known roster. |

RTSP is a recorder protocol, not a browser protocol. Point RAVEN at the HTTP snapshot, MJPEG, or HLS URL the NVR already publishes.

Design goal: video stays at native smoothness. Detection is an overlay, never a hitch in the feed.

---

### 04 · Intelligence

**On-device ALPR.** Simulated cameras run plate, vehicle type, color, and make locally so the wall never waits on a network round-trip.

**Motion first.** USB and IP feeds use a lightweight motion tracker. Boxes appear without shipping every frame to a model.

**Identify.** On a USB tile, Identify captures the current frame and asks Grok vision for vehicles and plates. Results become reads, including hotlist and known matching.

**Hotlist engine.** Normalized plate matching (spaces and dashes ignored). Stolen, BOLO, missing, or custom. Audio ping and an acknowledge banner when a watched plate hits any camera.

A read contains plate and confidence; vehicle color and make; type (sedan, SUV, truck, van, motorcycle, bus); camera and location; inbound or outbound; snapshot when available; hot / known flags.

**What operators actually do**

1. See a hot hit, open the camera, confirm the vehicle, notify property or local PD with a plate and timestamp.
2. Search a partial plate or “white F-150” after an incident.
3. Mark vendor and resident plates as known so the wall stays quiet for people who belong there.

---

### 05 · Why ATS MATRIX

Municipal LPR networks rent you a pole and a portal. ATS MATRIX RAVEN is software you run against cameras you control. The intelligence stays with the operator.

| | Typical LPR service | RAVEN by ATS MATRIX |
| --- | --- | --- |
| Hardware lock-in | Vendor poles, vendor install | USB, existing IP, or demo scenes |
| Time to first plate | Procurement cycle | Open the command center |
| Hotlist | Often LE-gated | Your plates, your reasons |
| Residents | Rarely first-class | Known roster on every read |
| Search | Export and hope | Plate, make, color, camera, tag |
| Brand | Their network | ATS MATRIX · RAVEN |

**Use cases.** Gated HOA entrance. Clubhouse lot after hours. Warehouse or church lot reconstruction. Training and sales via simulated Cutler Trace scenes so a buyer sees ALPR before a single screw is turned.

RAVEN is designed and branded by ATS MATRIX (Anyelo). Independent product.

---

### 06 · Responsible use

ALPR is sensitive. ATS MATRIX ships RAVEN for lawful property security. The operator is responsible for how cameras are aimed and how plates are stored or shared.

- Record and process only areas you are legally allowed to observe.
- Do not impersonate law enforcement or enroll plates for harassment, stalking, or discrimination.
- Florida and many states require all-party consent for audio. RAVEN’s USB path requests video only.
- Treat hotlists as perishable. Remove stale BOLOs. Document why a plate is watched.
- If you share a read with police, share the minimum: plate, time, camera, direction, snapshot.
- Tell residents cameras are in use. Opacity is not a feature.

Camera configuration, hotlists, known plates, settings, and a rolling window of reads are stored in the operator’s browser. Simulated traffic is demonstration data. Identify calls send a still frame to xAI under the app owner’s API quota.

This brief is not legal advice.

---

### 07 · Product license

Copyright © 2026 ATS MATRIX (Anyelo). All rights reserved.

See [LICENSE](../LICENSE) for the full grant, restrictions, warranty, and trademark terms.

---

### 08 · Open-source licenses

See [THIRD-PARTY-LICENSES.md](./THIRD-PARTY-LICENSES.md).

---

### 09 · Close

See the plate. Own the minute.

Open the live wall. Watch North Gate. When a hotlist plate rolls through, that is the product: a stolen plate, a camera name, a timestamp, and a decision while the car is still on the street.

ATS MATRIX does not rent you a pole. We give you a command center for the cameras you already have — and a simulation so the board can see ALPR before the first install.

**ATS MATRIX**  
Anyelo · Product owner  
RAVEN · Street-level vehicle intelligence · Command center edition · August 2026

Document classification: confidential — for intended operators and investors of ATS MATRIX.
