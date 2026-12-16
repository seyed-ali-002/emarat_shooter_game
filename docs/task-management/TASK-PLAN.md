# Emarat Shooter — Implementation Task Plan

این سند برنامه اجرایی پروژه است. Taskها عمداً نه در حد «ساخت بازی» کلی هستند و نه آن‌قدر ریز که هر Task چند ساعت کار مدیریتی ایجاد کند. هر Task یک واحد قابل اجرا، review و commit است.

## قواعد

- هر Task یک Owner اصلی دارد.
- هر Task یک Area مشخص دارد.
- Dependencyها ترتیب واقعی پیاده‌سازی را تعیین می‌کنند.
- Task فقط وقتی Ready است که همه dependencyهای مستقیم آن Done باشند.
- نفر دوم در Taskهای دارای contract، input/review می‌دهد اما Owner دوگانه ایجاد نمی‌شود.
- این سند زمان‌بندی چند هفته‌ای نیست؛ فقط ترتیب و وابستگی را مشخص می‌کند.

## Phase 0 — Foundation

### EM-01 — Project Foundation
- Owner: سید
- Area: shared/repository
- Dependencies: None
- Scope:
  - ساخت ساختار client/server/shared
  - تعریف conventions مربوط به env و packageها
  - جداسازی assets/reference/generated files
  - تعریف commandهای پایه development
- Output: skeleton قابل استفاده برای هر دو نفر
- Acceptance: هر دو نفر بتوانند بدون تغییر ساختار پروژه کار خود را شروع کنند.

### EM-02 — Three.js Client Bootstrap
- Owner: سید
- Area: client
- Dependencies: EM-01
- Scope:
  - Vite + TypeScript + Three.js
  - Game / Renderer / Scene / Camera / GameLoop
  - Asset Loader abstraction
  - Debug mode
  - minimal render scene
- Output: browser client
- Acceptance: scene بدون خطا render شود و resize/game loop درست کار کند.

### EM-03 — FastAPI Server Bootstrap
- Owner: خلوصی
- Area: server
- Dependencies: EM-01
- Scope:
  - FastAPI configuration
  - health endpoint
  - structured logging
  - lifecycle
  - fixed tick abstraction
  - player/session registry اولیه
- Output: server پایه
- Acceptance: server اجرا شود و tick loop مستقل از gameplay کار کند.

### EM-04 — Shared Game Model & Network Protocol v1
- Owner: خلوصی
- Area: shared/protocol
- Dependencies: EM-01, EM-03
- Scope:
  - Player/Team/Match IDs
  - Player State / Match State
  - Input / Snapshot / Event envelopes
  - protocol version
  - authoritative/client-owned fields
- Output: قرارداد مشترک client/server
- Acceptance: client و server یک schema معتبر و یکسان داشته باشند.

## Phase 1 — FPS Core

### EM-05 — Local FPS Controller
- Owner: سید
- Area: client/player
- Dependencies: EM-02
- Scope:
  - Pointer Lock
  - mouse look
  - WASD
  - sprint
  - crouch
  - jump
  - gravity
  - movement state
- Output: FPS controller
- Acceptance: بازیکن در test scene طبیعی حرکت و نگاه کند.

### EM-06 — Server Player Simulation
- Owner: خلوصی
- Area: server/player
- Dependencies: EM-03, EM-04
- Scope:
  - authoritative player state
  - movement intent
  - input validation
  - server position/velocity
  - authoritative snapshots
- Output: server-side player simulation
- Acceptance: چند player از input شبیه‌سازی شوند و input نامعتبر reject شود.

### EM-07 — Physics & Collision Foundation
- Owner: خلوصی
- Area: shared/physics
- Dependencies: EM-05, EM-06
- Scope:
  - Rapier یا physics layer نهایی
  - player capsule
  - static collision
  - collision categories
  - map collision contract
- Output: physics پایه
- Acceptance: player از wall عبور نکند و client/server collision assumptions یکسان باشند.

## Phase 2 — Mansion

### EM-08 — Mansion Reference Catalog & Scale Plan
- Owner: ابولفضل
- Area: map/reference
- Dependencies: EM-01
- Scope:
  - دریافت عکس/ویدیوهای عمارت
  - استخراج frameهای مهم
  - دسته‌بندی فضاها
  - reference index
  - اندازه‌گذاری اولیه
  - ثبت uncertaintyها
- Output: reference package
- Acceptance: اتاق‌ها، مسیرها، ورودی‌ها، پله‌ها، coverها و اندازه‌های قابل اتکا مشخص باشند.

### EM-09 — Mansion Gameplay Greybox
- Owner: ابولفضل
- Area: client/map
- Dependencies: EM-07, EM-08
- Scope:
  - floor/wall/room
  - door/stair
  - major cover
  - spawn candidates
  - combat zones
  - traversal/sightline validation
- Output: greybox کامل
- Acceptance: map کاملاً قابل traversal باشد و مسیرهای combat مشخص باشند.

### EM-10 — Map Gameplay Metadata & Bot Navigation
- Owner: فقیه
- Area: server/map
- Dependencies: EM-09
- Scope:
  - team spawn
  - choke points
  - cover nodes
  - combat zones
  - navigation graph
  - map bounds
- Output: authoritative map metadata
- Acceptance: server بتواند spawn و navigation را برای bot و validation ارائه کند.

## Phase 3 — Combat & Characters

### EM-11 — Weapon Data & First-Person Weapon Client
- Owner: سید
- Area: client/weapons
- Dependencies: EM-05
- Scope:
  - data-driven weapon schema
  - Rifle
  - Pistol
  - fire/reload/switch states
  - ADS
  - recoil
  - sway
  - muzzle effects
  - crosshair hooks
- Output: weapon client system
- Acceptance: دو weapon بدون hard-code شدن داخل Player Controller کار کنند.

### EM-12 — Authoritative Weapon & Damage Server
- Owner: خلوصی
- Area: server/combat
- Dependencies: EM-06, EM-04
- Scope:
  - weapon definitions
  - fire-rate validation
  - ammo validation
  - hit detection
  - damage calculation
  - health/death
  - authoritative combat events
- Output: server combat authority
- Acceptance: فقط server بتواند damage/death ایجاد کند.

### EM-13 — Character Runtime & Animation Pipeline
- Owner: ابولفضل
- Area: client/characters
- Dependencies: EM-02, EM-05
- Scope:
  - GLB character loader
  - animation state mapping
  - idle/walk/run/sprint/crouch/jump/death
  - placeholder/custom character support
  - weapon mount points
- Output: character runtime
- Acceptance: GLB character بدون تغییر gameplay code قابل جایگزینی باشد.

### EM-14 — Character Selection & Loadout Model
- Owner: سید
- Area: client/ui/shared
- Dependencies: EM-11, EM-12, EM-13
- Scope:
  - character preview/selection
  - primary/secondary loadout
  - local validation
  - selection intent
  - server validation contract با نفر ۲
- Output: stable character/loadout contract
- Acceptance: selection معتبر پذیرفته و selection نامعتبر reject شود.

## Phase 4 — LAN Multiplayer

### EM-15 — LAN WebSocket Transport & Session Lifecycle
- Owner: خلوصی
- Area: server/network
- Dependencies: EM-03, EM-04, EM-06
- Scope:
  - WebSocket handshake
  - player join/leave
  - connection IDs
  - input ingestion
  - snapshot/event broadcast
  - tick sequence
  - server time
  - disconnect handling
- Output: LAN transport
- Acceptance: حداقل دو browser client به یک server متصل شوند.

### EM-16 — Client Network Integration & Remote Players
- Owner: سید
- Area: client/network
- Dependencies: EM-02, EM-04, EM-15
- Scope:
  - Network Manager
  - message validation
  - local input sending
  - remote player interpolation
  - prediction/reconciliation hooks
- Output: multiplayer client
- Acceptance: دو client حرکت یکدیگر را ببینند و local input responsive بماند.

### EM-17 — Authoritative Multiplayer Combat Integration
- Owner: خلوصی
- Area: server/combat/network
- Dependencies: EM-12, EM-15, EM-16
- Scope:
  - fire request در server tick
  - hit/damage/death events
  - health/ammo synchronization
  - sequence numbers
  - duplicate request protection
- Output: multiplayer combat
- Acceptance: دو player در LAN به یکدیگر شلیک کنند و server تصمیم نهایی را بگیرد.

## Phase 5 — TDM / UI / AI

### EM-18 — Team Deathmatch Lifecycle
- Owner: خلوصی
- Area: server/match
- Dependencies: EM-10, EM-17
- Scope:
  - lobby
  - ready
  - warmup
  - countdown
  - playing
  - results
  - team assignment
  - spawn/respawn
  - score
  - timer
  - match reset
- Output: TDM state machine
- Acceptance: match کامل start/end/restart شود.

### EM-19 — HUD & Match Interface
- Owner: سید
- Area: client/ui
- Dependencies: EM-14, EM-16, EM-18
- Scope:
  - crosshair
  - health
  - ammo
  - weapon
  - team score
  - timer
  - kill feed
  - scoreboard
  - damage direction
  - respawn/results
- Output: gameplay HUD
- Acceptance: HUD با authoritative state هماهنگ باشد.

### EM-20 — Bots & Combat Behavior
- Owner: فقیه
- Area: server/bots
- Dependencies: EM-10, EM-12, EM-18
- Scope:
  - bot lifecycle
  - state machine
  - navigation
  - target selection
  - vision
  - attack
  - reload
  - cover
  - retreat
  - difficulty
- Output: playable bots
- Acceptance: botها در Mansion حرکت و combat کنند و در TDM شرکت کنند.

## Phase 6 — Final Mansion & Audio

### EM-21 — Game-ready Mansion Asset Pipeline
- Owner: ابولفضل
- Area: assets/map
- Dependencies: EM-08, EM-09, EM-10
- Scope:
  - source mesh/photogrammetry در صورت مناسب بودن
  - cleanup
  - retopology
  - UV
  - PBR materials
  - GLB/GLTF
  - collision mesh
  - LOD
  - texture optimization
- Output: final game-ready Mansion
- Acceptance: asset با greybox منطبق باشد، در browser load شود و budget مشخص داشته باشد.

### EM-22 — Weapons / Footsteps / Mansion Audio
- Owner: ابولفضل
- Area: client/audio
- Dependencies: EM-11, EM-13, EM-21
- Scope:
  - Audio Manager
  - positional audio
  - weapon/reload/impact
  - footsteps
  - ambience
  - spatial mansion zones
  - volume categories
  - browser audio unlock
- Output: gameplay audio
- Acceptance: audio spatialized و قابل کنترل باشد و startup را block نکند.

## Phase 7 — Product Flow

### EM-23 — LAN Lobby, Main Menu & Settings
- Owner: سید
- Area: client/ui/network
- Dependencies: EM-15, EM-18, EM-19
- Scope:
  - main menu
  - Play
  - host/join LAN
  - player list
  - character/loadout entry
  - controls
  - graphics
  - audio settings
- Output: complete user flow
- Acceptance: کاربر از browser launch تا ورود به TDM مسیر کامل داشته باشد.

## Phase 8 — Optimization & Release

### EM-24 — Client/Server Profiling & Optimization
- Owner: فقیه
- Area: cross-cutting
- Dependencies: EM-21, EM-20, EM-23
- Scope:
  - FPS/GPU/CPU/memory profiling
  - server tick profiling
  - bandwidth profiling
  - LOD/culling/texture optimization
  - snapshot optimization
  - MVP performance budgets
- Output: measured performance baseline
- Acceptance: bottleneckهای اصلی اندازه‌گیری و موارد مهم بهینه شده باشند.

### EM-25 — End-to-End MVP Hardening & Release
- Owner: سید
- Area: cross-cutting
- Dependencies: EM-22, EM-23, EM-24
- Scope:
  - clean checkout/build
  - startup flow
  - 2-player LAN
  - bot-filled TDM
  - disconnect/reconnect validation
  - invalid-input validation با نفر ۲
  - README/runbook/release checklist
- Output: MVP release candidate
- Acceptance: Clone → Start → LAN → Complete TDM بدون intervention دستی خارج از runbook.

# Dependency Order

## Initial gate
EM-01

## Parallel foundation
EM-02
EM-03
EM-08

## FPS/server convergence
EM-04 → EM-05 + EM-06 → EM-07

## Greybox
EM-07 + EM-08 → EM-09 → EM-10

## Combat/character
EM-05 → EM-11
EM-06 + EM-04 → EM-12
EM-02 + EM-05 → EM-13
EM-11 + EM-12 + EM-13 → EM-14

## Multiplayer
EM-03 + EM-04 + EM-06 → EM-15
EM-02 + EM-04 + EM-15 → EM-16
EM-12 + EM-15 + EM-16 → EM-17

## First complete gameplay slice
EM-10 + EM-17 → EM-18
EM-14 + EM-16 + EM-18 → EM-19
EM-10 + EM-12 + EM-18 → EM-20

## Final content
EM-08 + EM-09 + EM-10 → EM-21
EM-11 + EM-13 + EM-21 → EM-22

## Product and release
EM-15 + EM-18 + EM-19 → EM-23
EM-21 + EM-20 + EM-23 → EM-24
EM-22 + EM-23 + EM-24 → EM-25

# Critical Path

EM-01 → EM-03 → EM-04 → EM-06 → EM-15 → EM-16 → EM-17 → EM-18 → EM-23 → EM-24 → EM-25

این Critical Path زمان‌بندی نیست؛ فقط dependencyهای blocking را نشان می‌دهد.

# Team Ownership

## سید — Client / Core / UX
- EM-01, EM-02, EM-05, EM-11, EM-14, EM-16, EM-19, EM-23, EM-25
- حوزه: Three.js client، FPS controller، weapon presentation، character/loadout UI، network client، HUD، menu/lobby client و release integration.

## خلوصی — Server / Networking / Combat
- EM-03, EM-04, EM-06, EM-07, EM-12, EM-15, EM-17, EM-18
- حوزه: FastAPI، protocol، server simulation، physics validation، authoritative combat، WebSocket/LAN و TDM state machine.

## ابولفضل — Mansion / Characters / Audio
- EM-08, EM-09, EM-13, EM-21, EM-22
- حوزه: reference processing، mansion greybox، character assets/animation، final mansion asset و audio.

## فقیه — AI / Gameplay Infrastructure / Performance
- EM-10, EM-20, EM-24
- حوزه: map gameplay metadata، bot navigation/AI و profiling/optimization.

## کمینه‌سازی تداخل
- سید و خلوصی فقط در Client/Server contracts و integrationهای مشخص به هم وابسته‌اند.
- ابولفضل مالک asset pipeline است و وارد server gameplay نمی‌شود.
- فقیه navigation/bot/performance را مستقل نگه می‌دارد و خروجی map metadata را مصرف می‌کند.
- هیچ Task دو Owner ندارد؛ integration فقط از طریق dependencyهای ثبت‌شده انجام می‌شود.

# MVP Gate

MVP فقط زمانی Done است که:
1. یک Mansion قابل بازی وجود داشته باشد.
2. دو team وجود داشته باشند.
3. Rifle و Pistol وجود داشته باشند.
4. حداقل دو Character قابل انتخاب باشند.
5. LAN multiplayer کار کند.
6. Bot وجود داشته باشد.
7. Damage/Death/Respawn authoritative باشد.
8. TDM از Lobby تا Results کامل اجرا شود.
9. HUD و Audio پایه وجود داشته باشند.
10. پروژه از checkout تمیز قابل اجرا باشد.
