# Third-Party Character Assets

## Selected Ready-Made Pack

Project characters now use ready-made game characters instead of custom face sculpting.

Source pack: Akuyzer — Rigged Characters Sampler.

Included profiles:
- SA-002 — outdoor man
- SA-003 — rugged man
- SA-004 — police officer

The pack provides GLB and FBX files with embedded PBR textures and humanoid rigs. The three models were inspected in Blender 5.3.1: each is 2.0 m tall and uses a 65-bone rig.

## License

The creator permits use in personal and commercial games, videos, and renders, but prohibits reselling or redistributing the raw model files. Therefore the source pack and imported character binaries are kept outside Git and are downloaded locally by the setup script.

Source:
https://akuyzer.itch.io/rigged-characters-sampler-free

## Local Setup

Run:

    scripts/blender/setup_ready_made_characters.sh

The script downloads the free pack, extracts it under `tools/ready-made-characters/`, and places the three local runtime files under `assets/characters/ready-made/`.

## Character Policy

No facial customization is applied.

The selected ready-made model is the character identity itself. Future player profiles should prefer characters from the same pack or another pack with a shared skeleton and consistent scale. Body/face editing is intentionally out of scope unless the team later decides that the ready-made library is insufficient.

## Current Blender Review

`assets/blender/characters/ready-made/ready_made_characters.blend` is a local review scene containing all three selected characters side-by-side.