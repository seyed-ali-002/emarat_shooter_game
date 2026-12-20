import bpy
ADDON = "blender_mcp_addon"
if ADDON not in bpy.context.preferences.addons:
    bpy.ops.preferences.addon_enable(module=ADDON)
scene = bpy.context.scene
props = getattr(scene, "mcp_server_props", None)
if props:
    props.host = "127.0.0.1"
    props.port = 9876
bpy.ops.mcp.start_server()
print("[Emarat Blender MCP] server started on 127.0.0.1:9876")
