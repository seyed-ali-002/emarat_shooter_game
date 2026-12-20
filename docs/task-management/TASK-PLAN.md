# Emarat Shooter — Blender-Centered Implementation Task Plan

این سند ترتیب اجرایی پروژه را مشخص می‌کند. Blender اکنون بخشی از معماری تولید محتواست و Taskهای map/character/weapon باید از pipeline آن عبور کنند.

## قواعد

- هر Task یک Owner اصلی دارد.
- Dependencyها ترتیب واقعی اجرا را تعیین می‌کنند.
- Taskهای Blender ابتدا source asset را می‌سازند؛ runtime integration بعد از validation انجام می‌شود.
- `.blend` منبع قابل ویرایش است و GLB/GLTF خروجی runtime است.
- gameplay authority داخل Blender قرار نمی‌گیرد.
- هر asset production باید قبل از integration از Gateهای visual/scale/collision/LOD عبور کند.

## Phase 0 — Foundation & DCC Toolchain

### EM-01 — Project Foundation
- Owner: سید
- Dependencies: None
- ساختار repository، env، Docker، Make و asset separation.
- Acceptance: client/server مستقل boot شوند.

### EM-02 — Three.js Client Bootstrap
- Owner: سید
- Dependencies: EM-01
- Vite/TS/Three.js، Game/Renderer/Scene/Camera/GameLoop، Asset Loader و Debug.
- Acceptance: scene و resize/game loop بدون خطا.

### EM-03 — FastAPI Server Bootstrap
- Owner: خلوصی
- Dependencies: EM-01
- FastAPI، health، logging، lifecycle و tick abstraction.

### EM-04 — Shared Game Model & Network Protocol v1
- Owner: خلوصی
- Dependencies: EM-01, EM-03
- Player/Team/Match IDs، input/snapshot/event envelopes و protocol version.

### EM-26 — Blender DCC & MCP Toolchain
- Owner: سید
- Dependencies: EM-01
- Blender 5.3.1 integration، pinned Blender MCP، addon bridge، Codex MCP config، setup/start scripts، source/runtime asset directories.
- Acceptance: MCP بتواند scene زنده Blender را inspect و modify کند.

## Phase 1 — Reference & Mansion Blockout

### EM-08 — Mansion Reference Catalog & Scale Plan
- Owner: ابولفضل
- Dependencies: EM-26
- catalog عکس/ویدیو، frame extraction، measurement، room index و uncertainty log.
- Acceptance: reference package قابل مدل‌سازی باشد.

### EM-09 — Mansion Blender Gameplay Greybox
- Owner: ابولفضل
- Dependencies: EM-07, EM-08, EM-26
- greybox کامل در Blender، اتاق‌ها، درها، پله، cover، spawn، sightline و traversal.
- Acceptance: map برای TDM traversal-ready باشد.

### EM-10 — Map Gameplay Metadata & Bot Navigation
- Owner: فقیه
- Dependencies: EM-09
- spawn، choke، cover، combat zone، bounds و navigation graph.

## Phase 2 — FPS Runtime Foundation

### EM-05 — Local FPS Controller
- Owner: سید
- Dependencies: EM-02
- Pointer Lock، mouse look، WASD، sprint، crouch، jump، gravity و movement state.

### EM-06 — Server Player Simulation
- Owner: خلوصی
- Dependencies: EM-03, EM-04
- authoritative player state، input validation، position/velocity و snapshots.

### EM-07 — Physics & Collision Foundation
- Owner: خلوصی
- Dependencies: EM-05, EM-06
- Rapier/physics layer، capsule، static collision و map collision contract.

## Phase 3 — Environment Production

### EM-21 — Mansion Production Asset Pipeline
- Owner: ابولفضل
- Dependencies: EM-08, EM-09, EM-10, EM-26
- production modeling، modular kit، high/low poly، UV، PBR، baking، collision، LOD، lighting و GLB export.
- Acceptance: mansion production asset با performance budget وارد runtime شود.

## Phase 4 — Character Production

### EM-13 — Character Blender Production & Runtime Pipeline
- Owner: ابولفضل
- Dependencies: EM-02, EM-05, EM-26
- modeling، retopology، UV/PBR، rig، skinning، weapon sockets، animation actions، LOD و GLB export؛ سپس loader/state mapping در Three.js.
- Acceptance: حداقل دو operator قابل spawn و animation باشند.

### EM-14 — Character Selection & Loadout Model
- Owner: سید
- Dependencies: EM-11, EM-12, EM-13
- preview/selection، primary/secondary، local validation و server validation contract.

## Phase 5 — Weapon Production & Combat

### EM-11 — Weapon Data & First-Person Weapon Client
- Owner: سید
- Dependencies: EM-05, EM-26
- data-driven schema، rifle/pistol، fire/reload/switch، ADS، recoil، sway و visual hooks.

### EM-12 — Authoritative Weapon & Damage Server
- Owner: خلوصی
- Dependencies: EM-06, EM-04
- weapon definitions، fire-rate/ammo validation، hit detection، damage، health/death و combat events.

### EM-22 — Weapon Production & Audio Integration
- Owner: ابولفضل
- Dependencies: EM-11, EM-13, EM-21
- Blender rifle/pistol assets، first-person presentation، muzzle/magazine sockets، animation hooks، weapon/footstep/mansion audio.
- Acceptance: visual/audio weapon package runtime-ready باشد.

## Phase 6 — Authoritative LAN Multiplayer

### EM-15 — LAN WebSocket Transport & Session Lifecycle
- Owner: خلوصی
- Dependencies: EM-03, EM-04, EM-06
- handshake، join/leave، input ingestion، snapshots/events، server time و disconnect.

### EM-16 — Client Network Integration & Remote Players
- Owner: سید
- Dependencies: EM-02, EM-04, EM-15
- Network Manager، validation، input sending، interpolation و prediction/reconciliation hooks.

### EM-17 — Authoritative Multiplayer Combat Integration
- Owner: خلوصی
- Dependencies: EM-12, EM-15, EM-16
- combat events، hit confirmation، death/respawn، score authority.

### EM-18 — Team Deathmatch Lifecycle
- Owner: خلوصی
- Dependencies: EM-10, EM-17
- teams، timer، score limit، spawn/respawn، start/end state.

## Phase 7 — Bots & Match Systems

### EM-20 — Bots & Combat Behavior
- Owner: فقیه
- Dependencies: EM-10, EM-12, EM-18
- navigation، perception، aim، fire/reload، team behavior و respawn.

### EM-19 — HUD & Match Interface
- Owner: سید
- Dependencies: EM-14, EM-16, EM-18
- crosshair، health، ammo، weapon، score، timer، kill feed، scoreboard، damage direction و results.

## Phase 8 — Menu, Lobby & Presentation

### EM-23 — LAN Lobby, Main Menu & Settings
- Owner: سید
- Dependencies: EM-15, EM-18, EM-19
- main menu، host/join، player list، character/loadout entry، controls، graphics و audio settings.

### EM-24 — Client/Server Profiling & Optimization
- Owner: فقیه
- Dependencies: EM-21, EM-20, EM-23
- GPU/CPU profiling، memory، network، LOD/culling/instancing، asset compression و loading.

## Phase 9 — Release

### EM-25 — End-to-End MVP Hardening & Release
- Owner: سید
- Dependencies: EM-22, EM-23, EM-24
- clean checkout، build/startup، 2-player LAN، bot TDM، reconnect، invalid-input validation، documentation و release checklist.

## Critical Path

```text
EM-01
  ├─ EM-26
  │    ├─ EM-08 ─ EM-09 ─ EM-10 ─ EM-21
  │    └─ EM-13
  └─ EM-03 ─ EM-04 ─ EM-06 ─ EM-15 ─ EM-16 ─ EM-17 ─ EM-18
                                             │
EM-02 ─ EM-05 ───────────────────────────────┤
                                             ▼
                                  EM-19 / EM-20 / EM-23
                                             │
                                  EM-22 / EM-24 ─ EM-25
```
