# Task Management

فهرست اجرایی پروژه در TASK-PLAN.md قرار دارد.

- TASK-PLAN.md: شرح کامل 26 Task، Owner، Area، Scope، Acceptance و Dependency
- TASK-BOARD.csv: برد قابل import
- هر Task یک واحد قابل commit است.
- Ready فقط وقتی است که تمام dependencyهای مستقیم Done باشند.
- این برنامه زمان‌بندی طولانی نیست و فقط ترتیب اجرایی و وابستگی‌ها را مشخص می‌کند.

## وضعیت DCC

- Blender 5.3.1 is the project DCC.
- Blender MCP is configured and connected through the local Codex MCP configuration.
- EM-26 is complete; production asset tasks now depend on the Blender pipeline.

## تقسیم چهار نفره

| عضو | حوزه اصلی | Taskها |
|---|---|---|
| سید | Client / Core / UX | EM-01, EM-02, EM-05, EM-11, EM-14, EM-16, EM-19, EM-23, EM-25, EM-26 |
| خلوصی | Server / Networking / Combat | EM-03, EM-04, EM-06, EM-07, EM-12, EM-15, EM-17, EM-18 |
| ابولفضل | Mansion / Characters / Audio | EM-08, EM-09, EM-13, EM-21, EM-22 |
| فقیه | AI / Gameplay Infrastructure / Performance | EM-10, EM-20, EM-24 |

## Completed

- EM-01 — Project Foundation: Done
  - Repository structure established.
  - Docker and Docker Compose foundation established.
  - Makefile and development commands established.
  - Environment conventions documented.
  - Git ignore/container ignore conventions established.
  - Client/server package conventions established.
  - Reference assets committed.

- EM-02 — Three.js client bootstrap — Done

- EM-26 — Blender DCC & MCP toolchain: Done
  - Blender 5.3.1 verified.
  - Blender MCP installed in an isolated Python 3.12 environment.
  - Blender add-on connected on `127.0.0.1:9876`.
  - Codex MCP configuration added.
  - Reproducible setup/start scripts added.
