# Blender ekransız: sur kulesini oyun yuvasına oturtur ve sur yolu geçidini keser.
# Kullanım: blender -b -P kapi_kes.py -- <girdi.glb> <cikti.glb> <json parametre>
# Parametre: {"H0": modelin gerçek boyu (G26c ölçümü), "s": [sx, sy, sz] (H0'a göre eksen çarpanları),
#             "ry": derece (y ekseni dönüşü, oturtmadan önce), "zc": yuva derinlik merkezi (oyun z),
#             "kapilar": [[eksen "x", zc, en, y0, boy]], "agizlar": [[eksen "x", zc, en, y0, boy]]}
# Çıktı kökeni: x kule merkezi, y=0 taban, z oyunun sur ekseni (kapı zc'leri buna göre). +z dış (ova) yönü.
import bpy, sys, json, math, bmesh
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
src, dst, prm = argv[0], argv[1], json.loads(argv[2])

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
bpy.ops.object.select_all(action="DESELECT")
for o in objs:
    o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]
if len(objs) > 1:
    bpy.ops.object.join()
ob = bpy.context.view_layer.objects.active
# ebeveyn dönüşümlerini uygula
bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)


def kutu(o):
    vs = [o.matrix_world @ v.co for v in o.data.vertices]
    mn = Vector((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs)))
    mx = Vector((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))
    return mn, mx

# Blender: z yukarı (glTF y → Blender z, glTF z → Blender -y). Oyun (x, y, z) = Blender (x, z, -y)
mn, mx = kutu(ob)
h = mx.z - mn.z
k = float(prm["H0"]) / h
ry = math.radians(float(prm.get("ry", 0.0)))
sx, sy, sz = prm["s"]
ob.data.transform(Matrix.Translation(-Vector(((mn.x + mx.x) / 2, (mn.y + mx.y) / 2, mn.z))))
ob.data.transform(Matrix.Rotation(ry, 4, "Z"))
# oyun x → Blender x, oyun y → Blender z, oyun z → Blender -y
ob.data.transform(Matrix.Diagonal((k * sx, k * sz, k * sy, 1.0)))
# derinlik merkezi: oyun zc → Blender y = -zc
ob.data.transform(Matrix.Translation(Vector((0, -float(prm["zc"]), 0))))
ob.data.update()
mn, mx = kutu(ob)
print("OTURTMA en=%.2f derin=%.2f boy=%.2f" % (mx.x - mn.x, mx.y - mn.y, mx.z - mn.z))

koyu = bpy.data.materials.new("gecit_ic")
koyu.use_nodes = True
koyu.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.16, 0.14, 0.12, 1.0)
koyu.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.95


def kesici(ad, zc, en, y0, boy, kemer):
    # x boyunca kuleyi baştan sona geçen kesici; kemerliyse üstü yarım silindir
    L = (mx.x - mn.x) + 4.0
    bm = bmesh.new()
    duz = boy - (en / 2.0 if kemer else 0.0)
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= L
        v.co.y *= en
        v.co.z = (v.co.z + 0.5) * duz
    if kemer:
        r = en / 2.0
        geom = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=16, radius1=r, radius2=r, depth=L)
        rot = Matrix.Rotation(math.radians(90), 4, "Y")
        bmesh.ops.transform(bm, matrix=rot, verts=geom["verts"])
        bmesh.ops.translate(bm, vec=Vector((0, 0, duz)), verts=geom["verts"])
    me = bpy.data.meshes.new(ad)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(ad, me)
    bpy.context.scene.collection.objects.link(o)
    o.location = Vector((0, -zc, y0))
    o.data.materials.append(koyu)
    return o


for i, (eks, zc, en, y0, boy) in enumerate(prm.get("kapilar", [])):
    c = kesici("kapi%d" % i, zc, en, y0, boy, False)
    md = ob.modifiers.new("kes%d" % i, "BOOLEAN")
    md.operation = "DIFFERENCE"
    md.solver = "EXACT"
    md.object = c
    md.material_mode = "TRANSFER"
    md.use_hole_tolerant = True
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.modifier_apply(modifier=md.name)
    bpy.data.objects.remove(c)
for i, (eks, zc, en, y0, boy) in enumerate(prm.get("agizlar", [])):
    c = kesici("agiz%d" % i, zc, en, y0, boy, False)
    md = ob.modifiers.new("agiz%d" % i, "BOOLEAN")
    md.operation = "DIFFERENCE"
    md.solver = "EXACT"
    md.object = c
    md.material_mode = "TRANSFER"
    md.use_hole_tolerant = True
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.modifier_apply(modifier=md.name)
    bpy.data.objects.remove(c)

print("UCGEN", sum(len(p.vertices) - 2 for p in ob.data.polygons))
bpy.ops.object.select_all(action="DESELECT")
ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=dst, export_format="GLB", use_selection=True, export_apply=True)
print("KAPIKES BITTI", dst)
