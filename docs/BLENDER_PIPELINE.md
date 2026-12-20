# Emarat Shooter — Blender Production Pipeline

## Purpose

Blender is now a first-class Digital Content Creation (DCC) tool in the project. It is responsible for producing the source-quality 3D content that the Three.js client consumes as optimized runtime assets.

Blender is **not** the game runtime and does not own gameplay state. Three.js owns presentation/runtime rendering; FastAPI owns authoritative multiplayer simulation.

## Toolchain

- Blender: `/mnt/1CEC9AE6EC9ABA0A/Blender/blender-5.3.1-linux-x64`
- Blender version: 5.3.1
- Blender MCP: `mcp-blender` community server
- MCP transport: stdio from Codex -> MCP server -> TCP `127.0.0.1:9876` -> Blender add-on
- Project setup: `scripts/blender/setup_mcp.sh`
- Blender launcher: `scripts/blender/start.sh`
- Blender startup bridge: `tools/blender-mcp/start_blender_mcp.py`
- Runtime interchange: GLB/GLTF

The selected MCP implementation is pinned to commit `95e831f` of `PWereh/mcp-blender`. It provides scene, modeling, mesh editing, materials, modifiers, animation, rendering, baking, rigging, validation and GLTF export capabilities.

## Source of Truth

Every asset has three distinct states:

1. **Reference** — photographs, video frames, concept material and measurements.
2. **Blender source** — editable `.blend` scene, source meshes, rigs, materials and authoring data.
3. **Runtime export** — validated GLB/GLTF, textures, collision meshes and LODs consumed by Three.js.

Runtime files must never be treated as the editable source of an asset.

## Directory Convention

```text
assets/
├── reference/
│   ├── Map/
│   ├── Characters/
│   └── Weapons/
├── blender/
│   ├── mansion/
│   ├── characters/
│   ├── weapons/
│   └── shared/
├── maps/               # validated runtime map GLB/GLTF
├── characters/         # validated runtime character GLB/GLTF
├── weapons/            # validated runtime weapon GLB/GLTF
└── generated/          # ignored renders, bakes, temporary exports and caches
```

`.blend1`, render previews, temporary bake files and local MCP installation files are not source-controlled.

## Asset Lifecycle

### 1. Reference Intake

- Catalog photos/video.
- Extract useful frames.
- Identify camera perspective and lens uncertainty.
- Record approximate dimensions.
- Tag references by room, object, character or weapon.

### 2. Blockout

Create a deliberately low-detail Blender scene first.

- Real-world scale in meters.
- Major walls, floors, stairs and openings.
- Traversal boundaries.
- Spawn locations.
- Combat lanes and sightlines.
- Cover volumes.

Blockout is reviewed for gameplay before expensive modeling begins.

### 3. High/Production Modeling

- Modular environment pieces.
- Clean topology.
- Bevels only where they materially affect silhouette/highlights.
- High-poly detail where baking is beneficial.
- Separate gameplay collision geometry.
- Consistent pivots/origins.
- Named collections and objects.

### 4. UV and Materials

Use a PBR workflow suitable for glTF/WebGL:

- Base Color
- Metallic
- Roughness
- Normal
- Ambient Occlusion where useful
- Emissive only where required

High-poly details can be baked into low-poly runtime meshes. Blender baking is used for normal/AO and other texture data when it reduces runtime geometry cost.

### 5. Characters

Characters are authored in Blender with:

- production mesh
- UVs/materials
- armature
- skin weights
- weapon attachment sockets
- animation actions
- consistent rest pose

Required MVP animation set:

- idle
- walk
- run
- sprint
- crouch
- jump/fall
- fire
- reload
- hit reaction
- death

Animations are organized so GLTF export preserves separate actions.

### 6. Weapons

Weapons are modeled as modular assets with explicit attachment points:

- root
- first-person camera mount
- muzzle
- magazine
- grip/hand reference
- optic/attachment sockets where applicable

Visual weapon data is separated from gameplay weapon data. Damage, fire rate and ammo are defined in TypeScript/shared schemas, not inside Blender.

### 7. Optimization

Before export:

- remove hidden/unnecessary geometry
- apply intended modifiers
- reduce material slots
- atlas/share textures where beneficial
- create LODs
- create collision meshes
- validate transforms
- validate normals/UVs
- validate animation clips
- validate dimensions

### 8. Runtime Export

GLB is the default delivery format because it packages geometry, materials and textures into a single binary asset. GLTF is allowed when separate files are useful during development.

Export settings must be consistent across all asset classes. The exported asset is then copied/validated into the corresponding runtime directory.

### 9. Runtime Validation

Every production asset must pass:

- import test in Three.js
- scale/orientation check
- material/texture check
- animation check for skinned assets
- collision check
- LOD check
- memory/file-size check
- visual comparison against reference
- target-FPS profiling in representative scenes

## Mansion Pipeline

```text
Photos / Video
      ↓
Reference Catalog
      ↓
Measurements + Scale Plan
      ↓
Blender Greybox
      ↓
Gameplay Review
      ↓
Modular Production Modeling
      ↓
High/Low Poly + Baking
      ↓
UV + PBR Materials
      ↓
Collision + LOD
      ↓
GLB Export
      ↓
Three.js Integration
      ↓
Performance / Visual Review
```

## Character Pipeline

### Ready-Made First Policy

For the MVP character roster, prefer production-ready humanoid packs over custom facial modeling. The current selected pack provides three rigged characters with a shared 65-bone rig and 2.0 m height. No face or body customization is applied.

The local setup is reproducible with `make characters-setup`. Raw source files remain ignored because the selected pack allows game use but prohibits raw redistribution.


```text
Reference
  ↓
Concept / silhouette
  ↓
Blender model
  ↓
Retopology
  ↓
UV + PBR
  ↓
Rig + skinning
  ↓
Animation set
  ↓
Weapon sockets
  ↓
LOD / optimization
  ↓
GLB export
  ↓
Character runtime
```

## Weapon Pipeline

```text
Reference
  ↓
Blockout / proportions
  ↓
Production model
  ↓
High/low poly
  ↓
UV + PBR
  ↓
First-person presentation setup
  ↓
Muzzle / magazine / attachment sockets
  ↓
LOD / optimization
  ↓
GLB export
  ↓
First-person weapon client
```

## MCP Usage Rules

1. MCP may create or modify Blender source assets, but it must not silently overwrite approved production assets.
2. Save work into the project's `assets/blender/` source tree.
3. Export runtime assets only into the designated runtime/generated paths.
4. Use small, inspectable operations rather than one opaque destructive script when practical.
5. Render a preview after significant geometry/material changes.
6. Validate scale and object naming before export.
7. Do not put gameplay authority into Blender scripts.
8. Do not store secrets/API keys in Blender scenes or MCP configuration.

## Approval Gates

- **Gate A:** Reference and measurements approved.
- **Gate B:** Greybox playable and sightlines approved.
- **Gate C:** Production model visually matches reference.
- **Gate D:** Runtime export passes validation and performance budget.
- **Gate E:** Asset integrated into the multiplayer build.
